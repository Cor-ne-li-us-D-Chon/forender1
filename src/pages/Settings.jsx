import { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import api from '../services/api';
import Toast from '../components/Toast';

export default function Settings() {
  const { user, setUser } = useAuth();
  const [name, setName] = useState(user?.name || '');
  const [passwords, setPasswords] = useState({ currentPassword: '', newPassword: '', confirmPassword: '' });
  const [toast, setToast] = useState(null);

  function notify(message, type = 'success') { setToast({ message, type }); setTimeout(() => setToast(null), 3500); }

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
        <section className="panel settings-panel"><div className="settings-avatar">{user?.name?.charAt(0)?.toUpperCase()}</div><div><h2>Profile information</h2><p>Update how your name appears across TaskFlow.</p></div><form onSubmit={updateName}><label>Full name<input value={name} onChange={(e) => setName(e.target.value)} /></label><label>Email address<input value={user?.email || ''} disabled /></label><button className="btn btn-primary">Save profile</button></form></section>
        <section className="panel settings-panel"><h2>Change password</h2><p>Use a strong password you do not use elsewhere.</p><form onSubmit={updatePassword}><label>Current password<input type="password" value={passwords.currentPassword} onChange={(e) => setPasswords({ ...passwords, currentPassword: e.target.value })} /></label><label>New password<input type="password" value={passwords.newPassword} onChange={(e) => setPasswords({ ...passwords, newPassword: e.target.value })} /></label><label>Confirm new password<input type="password" value={passwords.confirmPassword} onChange={(e) => setPasswords({ ...passwords, confirmPassword: e.target.value })} /></label><button className="btn btn-primary">Update password</button></form></section>
      </div>
    </div>
  );
}
