import { useEffect, useState } from 'react';
import { useAuth } from '../context/AuthContext';
import api from '../services/api';
import Toast from '../components/Toast';

export default function Settings() {
  const { user, setUser } = useAuth();
  const [name, setName] = useState(user?.name || '');
  const [passwords, setPasswords] = useState({ currentPassword: '', newPassword: '', confirmPassword: '' });
  const [toast, setToast] = useState(null);
  const [pushEnabled, setPushEnabled] = useState(false);
  const [pushBusy, setPushBusy] = useState(false);
  const pushSupported = typeof window !== 'undefined' && 'Notification' in window && 'serviceWorker' in navigator && 'PushManager' in window;

  function notify(message, type = 'success') { setToast({ message, type }); setTimeout(() => setToast(null), 3500); }

  useEffect(() => {
    let active = true;
    if (pushSupported && Notification.permission === 'granted') {
      navigator.serviceWorker.register('/sw.js')
        .then((registration) => registration.pushManager.getSubscription())
        .then(async (subscription) => {
          if (!subscription) return;
          await api.get('/notifications/vapid-public-key');
          await api.post('/notifications/subscriptions', subscription.toJSON());
          if (active) setPushEnabled(true);
        })
        .catch((error) => { console.error('Unable to check browser reminders', error.message); });
    }
    return () => { active = false; };
  }, [pushSupported]);

  async function togglePushReminders() {
    setPushBusy(true);
    try {
      if (!pushEnabled && Notification.permission !== 'granted') {
        const permission = Notification.permission === 'default'
          ? await Notification.requestPermission()
          : Notification.permission;
        if (permission !== 'granted') throw new Error('Allow browser notifications to turn reminders on.');
      }

      const registration = await navigator.serviceWorker.register('/sw.js');
      const currentSubscription = await registration.pushManager.getSubscription();
      if (currentSubscription && pushEnabled) {
        await api.delete('/notifications/subscriptions', { data: { endpoint: currentSubscription.endpoint } });
        await currentSubscription.unsubscribe();
        setPushEnabled(false);
        notify('Browser reminders turned off');
        return;
      }

      const { data } = await api.get('/notifications/vapid-public-key');
      const base64Key = data.publicKey.replace(/-/g, '+').replace(/_/g, '/');
      const paddedKey = base64Key.padEnd(Math.ceil(base64Key.length / 4) * 4, '=');
      const applicationServerKey = Uint8Array.from(
        atob(paddedKey),
        (character) => character.charCodeAt(0),
      );
      const subscription = currentSubscription || await registration.pushManager.subscribe({
        userVisibleOnly: true,
        applicationServerKey,
      });
      await api.post('/notifications/subscriptions', subscription.toJSON());
      setPushEnabled(true);
      notify('Browser reminders are on');
    } catch (error) {
      notify(error.response?.data?.message || error.message || 'Unable to update browser reminders', 'error');
    } finally {
      setPushBusy(false);
    }
  }

  async function updateName(event) {
    event.preventDefault();
    try {
      const { data } = await api.put('/profile', { name });
      setUser(data.user);
      notify('Profile updated');
    } catch (error) { notify(error.response?.data?.message || 'Unable to update profile', 'error'); }
  }

  async function updatePassword(event) {
    event.preventDefault();
    if (passwords.newPassword !== passwords.confirmPassword) return notify('Passwords do not match', 'error');
    try {
      await api.put('/profile/password', { currentPassword: passwords.currentPassword, newPassword: passwords.newPassword });
      setPasswords({ currentPassword: '', newPassword: '', confirmPassword: '' });
      notify('Password changed');
    } catch (error) { notify(error.response?.data?.message || 'Unable to change password', 'error'); }
  }

  return (
    <div className="settings-page page"><Toast toast={toast} onClose={() => setToast(null)} />
      <div className="page-heading"><div><p className="eyebrow">Account</p><h1>Settings</h1><p>Manage your profile and security preferences.</p></div></div>
      <div className="settings-grid">
        <section className="panel settings-panel notification-settings">
          <h2>Task reminders</h2>
          <p>Get alerts while TaskFlow is open and browser notifications when it is closed. Closed-site delivery depends on the API being awake.</p>
          <div className="notification-status">{pushSupported ? (pushEnabled ? 'Browser notifications are enabled' : 'Browser notifications are not enabled') : 'This browser does not support push notifications.'}</div>
          <button className="btn btn-primary" onClick={togglePushReminders} disabled={!pushSupported || pushBusy}>
            {pushBusy ? 'Updating...' : pushEnabled ? 'Turn off browser reminders' : 'Enable browser reminders'}
          </button>
        </section>
        <section className="panel settings-panel"><div className="settings-avatar">{user?.name?.charAt(0)?.toUpperCase()}</div><div><h2>Profile information</h2><p>Update how your name appears across TaskFlow.</p></div><form onSubmit={updateName}><label>Full name<input value={name} onChange={(e) => setName(e.target.value)} /></label><label>Email address<input value={user?.email || ''} disabled /></label><button className="btn btn-primary">Save profile</button></form></section>
        <section className="panel settings-panel"><h2>Change password</h2><p>Use a strong password you do not use elsewhere.</p><form onSubmit={updatePassword}><label>Current password<input type="password" value={passwords.currentPassword} onChange={(e) => setPasswords({ ...passwords, currentPassword: e.target.value })} /></label><label>New password<input type="password" value={passwords.newPassword} onChange={(e) => setPasswords({ ...passwords, newPassword: e.target.value })} /></label><label>Confirm new password<input type="password" value={passwords.confirmPassword} onChange={(e) => setPasswords({ ...passwords, confirmPassword: e.target.value })} /></label><button className="btn btn-primary">Update password</button></form></section>
      </div>
    </div>
  );
}
