import { useEffect, useState } from 'react';
import { X } from 'lucide-react';

const empty = { title: '', description: '', status: 'PENDING', priority: 'MEDIUM', dueDate: '', reminderAt: '' };

function toLocalDateTime(value) {
  if (!value) return '';
  const date = new Date(value);
  date.setMinutes(date.getMinutes() - date.getTimezoneOffset());
  return date.toISOString().slice(0, 16);
}

export default function TaskModal({ open, task, onClose, onSave }) {
  const [form, setForm] = useState(empty);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    if (task) setForm({
      title: task.title,
      description: task.description || '',
      status: task.status,
      priority: task.priority,
      dueDate: task.dueDate ? new Date(task.dueDate).toISOString().slice(0, 10) : '',
      reminderAt: toLocalDateTime(task.reminderAt),
    });
    else setForm(empty);
  }, [task, open]);

  if (!open) return null;

  async function submit(event) {
    event.preventDefault();
    if (!form.title.trim()) return setError('Task title is required');
    const reminderAt = form.reminderAt ? new Date(form.reminderAt) : null;
    const previousReminderAt = task?.reminderAt ? new Date(task.reminderAt).getTime() : null;
    if (reminderAt && reminderAt.getTime() !== previousReminderAt && reminderAt <= new Date()) {
      return setError('Reminder time must be in the future');
    }
    setSaving(true);
    setError('');
    try {
      await onSave({
        ...form,
        dueDate: form.dueDate || null,
        reminderAt: form.reminderAt ? new Date(form.reminderAt).toISOString() : null,
      });
      onClose();
    } catch (err) {
      setError(err.response?.data?.message || 'Unable to save task');
    } finally {
      setSaving(false);
    }
  }

  return (
    <div className="modal-backdrop" role="dialog" aria-modal="true">
      <div className="modal">
        <div className="modal-head">
          <div><p className="eyebrow">{task ? 'Edit task' : 'New task'}</p><h2>{task ? 'Update details' : 'Create a task'}</h2></div>
          <button className="icon-btn" onClick={onClose} aria-label="Close"><X size={20} /></button>
        </div>
        <form onSubmit={submit} className="task-form">
          {error && <div className="form-error">{error}</div>}
          <label>Task title<input value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} placeholder="What needs to be done?" /></label>
          <label>Description<textarea value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} placeholder="Add helpful notes..." rows="4" /></label>
          <div className="form-grid">
            <label>Status<select value={form.status} onChange={(e) => setForm({ ...form, status: e.target.value })}><option value="PENDING">Pending</option><option value="IN_PROGRESS">In Progress</option><option value="COMPLETED">Completed</option></select></label>
            <label>Priority<select value={form.priority} onChange={(e) => setForm({ ...form, priority: e.target.value })}><option value="LOW">Low</option><option value="MEDIUM">Medium</option><option value="HIGH">High</option></select></label>
          </div>
          <label>Due date<input type="date" value={form.dueDate} onChange={(e) => setForm({ ...form, dueDate: e.target.value })} /></label>
          <label>Reminder time<input type="datetime-local" value={form.reminderAt} onChange={(e) => setForm({ ...form, reminderAt: e.target.value })} /><small className="field-help">Get an alert at this time, even if the task is not due yet.</small></label>
          <div className="modal-actions"><button type="button" className="btn btn-secondary" onClick={onClose}>Cancel</button><button className="btn btn-primary" disabled={saving}>{saving ? 'Saving...' : task ? 'Save changes' : 'Create task'}</button></div>
        </form>
      </div>
    </div>
  );
}
