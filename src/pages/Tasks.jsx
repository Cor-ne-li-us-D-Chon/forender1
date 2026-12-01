import { useEffect, useState } from 'react';
import { Plus, Search, SlidersHorizontal, Pencil, Trash2, CalendarDays, Bell, Check } from 'lucide-react';
import api from '../services/api';
import TaskModal from '../components/TaskModal';
import Toast from '../components/Toast';

export default function Tasks() {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [status, setStatus] = useState('');
  const [priority, setPriority] = useState('');
  const [overdue, setOverdue] = useState(false);
  const [sort, setSort] = useState('createdDesc');
  const [modal, setModal] = useState(false);
  const [editing, setEditing] = useState(null);
  const [toast, setToast] = useState(null);
  const [confirm, setConfirm] = useState(null);

  function notify(message, type = 'success') {
    setToast({ message, type });
    setTimeout(() => setToast(null), 3500);
  }

  async function load() {
    setLoading(true);
    try {
      const params = { search, sort, overdue: overdue || undefined };
      if (status) params.status = status;
      if (priority) params.priority = priority;
      const { data } = await api.get('/tasks', { params });
      setTasks(data.tasks);
    } catch { notify('Unable to load tasks', 'error'); }
    finally { setLoading(false); }
  }

  useEffect(() => { const timer = setTimeout(load, 250); return () => clearTimeout(timer); }, [search, status, priority, overdue, sort]);

  async function saveTask(form) {
    if (editing) await api.put(`/tasks/${editing.id}`, form);
    else await api.post('/tasks', form);
    notify(editing ? 'Task updated' : 'Task created');
    setEditing(null);
    await load();
  }

  async function updateStatus(task, nextStatus) {
    try {
      await api.patch(`/tasks/${task.id}/status`, { status: nextStatus });
      notify(nextStatus === 'COMPLETED' ? 'Task completed' : 'Task reopened');
      await load();
    } catch { notify('Unable to update task', 'error'); }
  }

  async function removeTask() {
    try {
      await api.delete(`/tasks/${confirm.id}`);
      setConfirm(null);
      notify('Task deleted');
      await load();
    } catch { notify('Unable to delete task', 'error'); }
  }

  function edit(task) { setEditing(task); setModal(true); }

  return (
    <div className="tasks-page page">
      <Toast toast={toast} onClose={() => setToast(null)} />
      <div className="page-heading"><div><p className="eyebrow">Workspace</p><h1>My Tasks</h1><p>Organize and complete your work.</p></div><button className="btn btn-primary" onClick={() => { setEditing(null); setModal(true); }}><Plus size={18} /> Add task</button></div>
      <section className="task-toolbar">
        <label className="search-box"><Search size={17} /><input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search tasks..." /></label>
        <div className="filters"><SlidersHorizontal size={16} />
          <select value={status} onChange={(e) => setStatus(e.target.value)}><option value="">All statuses</option><option value="PENDING">Pending</option><option value="IN_PROGRESS">In Progress</option><option value="COMPLETED">Completed</option></select>
          <select value={priority} onChange={(e) => setPriority(e.target.value)}><option value="">All priorities</option><option value="LOW">Low</option><option value="MEDIUM">Medium</option><option value="HIGH">High</option></select>
          <button className={`filter-button ${overdue ? 'active' : ''}`} onClick={() => setOverdue(!overdue)}>Overdue</button>
          <select value={sort} onChange={(e) => setSort(e.target.value)}><option value="createdDesc">Newest first</option><option value="createdAsc">Oldest first</option><option value="dueAsc">Due date ↑</option><option value="dueDesc">Due date ↓</option></select>
        </div>
      </section>
      {loading ? <div className="page-loading"><div className="spinner" /></div> : tasks.length ? <div className="task-list">{tasks.map((task) => (
        <article className={`task-row ${task.status === 'COMPLETED' ? 'completed' : ''}`} key={task.id}>
          <button className={`task-check ${task.status === 'COMPLETED' ? 'checked' : ''}`} onClick={() => updateStatus(task, task.status === 'COMPLETED' ? 'PENDING' : 'COMPLETED')} aria-label={task.status === 'COMPLETED' ? 'Reopen task' : 'Complete task'}>{task.status === 'COMPLETED' && <Check size={14} />}</button>
          <div className="task-copy"><div><strong>{task.title}</strong><span className={`status status-${task.status.toLowerCase()}`}>{task.status.replace('_', ' ')}</span></div>{task.description && <p>{task.description}</p>}<div className="task-meta">{task.dueDate && <span className={new Date(task.dueDate) < new Date() && task.status !== 'COMPLETED' ? 'due-overdue' : ''}><CalendarDays size={14} /> {new Date(task.dueDate).toLocaleDateString()}</span>}{task.reminderAt && <span className="reminder-time"><Bell size={14} /> {new Date(task.reminderAt).toLocaleString()}</span>}<span className={`priority priority-${task.priority.toLowerCase()}`}>{task.priority}</span></div></div>
          <div className="task-actions"><button className="icon-btn" onClick={() => edit(task)} title="Edit"><Pencil size={17} /></button><button className="icon-btn danger" onClick={() => setConfirm(task)} title="Delete"><Trash2 size={17} /></button></div>
        </article>
      ))}</div> : <div className="empty-state large"><div className="empty-icon"><Check size={28} /></div><h3>No tasks found</h3><p>{search || status || priority || overdue ? 'Try changing your filters.' : 'Create a task to get started.'}</p>{!search && !status && !priority && !overdue && <button className="btn btn-primary" onClick={() => setModal(true)}>Add task</button>}</div>}
      <TaskModal open={modal} task={editing} onClose={() => { setModal(false); setEditing(null); }} onSave={saveTask} />
      {confirm && <div className="modal-backdrop"><div className="confirm-modal"><h2>Delete this task?</h2><p>“{confirm.title}” will be permanently removed.</p><div className="modal-actions"><button className="btn btn-secondary" onClick={() => setConfirm(null)}>Cancel</button><button className="btn btn-danger" onClick={removeTask}>Delete task</button></div></div></div>}
    </div>
  );
}
