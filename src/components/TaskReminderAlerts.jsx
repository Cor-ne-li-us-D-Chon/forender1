import { useEffect, useRef, useState } from 'react';
import api from '../services/api';
import Toast from './Toast';

export default function TaskReminderAlerts() {
  const [toast, setToast] = useState(null);
  const seenReminders = useRef(new Set());

  useEffect(() => {
    if (!toast) return undefined;
    const timer = window.setTimeout(() => setToast(null), 6000);
    return () => window.clearTimeout(timer);
  }, [toast]);

  useEffect(() => {
    let active = true;

    function showReminder(task) {
      if (!task?.id || !task.reminderAt) return;
      const key = `${task.id}:${task.reminderAt}`;
      if (seenReminders.current.has(key)) return;
      seenReminders.current.add(key);
      setToast({ message: `Reminder: ${task.title}`, type: 'success' });
    }

    async function checkReminders() {
      try {
        const { data } = await api.get('/tasks');
        if (!active) return;
        const now = Date.now();
        data.tasks
          .filter((task) => task.status !== 'COMPLETED' && !task.reminderSentAt && task.reminderAt && new Date(task.reminderAt).getTime() <= now)
          .forEach(showReminder);
      } catch (error) {
        console.error('Unable to check task reminders', error);
      }
    }

    function handleWorkerMessage(event) {
      if (event.data?.type === 'TASK_REMINDER') showReminder(event.data.task);
    }

    if ('serviceWorker' in navigator) {
      navigator.serviceWorker.addEventListener('message', handleWorkerMessage);
    }
    checkReminders();
    const timer = window.setInterval(checkReminders, 30_000);

    return () => {
      active = false;
      window.clearInterval(timer);
      if ('serviceWorker' in navigator) {
        navigator.serviceWorker.removeEventListener('message', handleWorkerMessage);
      }
    };
  }, []);

  return <Toast toast={toast} onClose={() => setToast(null)} />;
}
