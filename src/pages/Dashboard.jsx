import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Plus, CheckCircle2, Clock3, AlertTriangle, CalendarDays, ListTodo, ArrowRight } from 'lucide-react';
import api from '../services/api';
import { useAuth } from '../context/AuthContext';
import TaskModal from '../components/TaskModal';

export default function Dashboard() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [data, setData] = useState(null);
  const [modal, setModal] = useState(false);
  const [loading, setLoading] = useState(true);

  async function load() {
    try {
      const { data } = await api.get('/tasks/dashboard/stats');
      setData(data);
    } finally { setLoading(false); }
  }

  useEffect(() => { load(); }, []);

  async function createTask(form) {
    await api.post('/tasks', form);
    await load();
  }

  const cards = data ? [
    { label: 'Total tasks', value: data.stats.total, icon: ListTodo, tone: 'violet' },
    { label: 'Completed', value: data.stats.completed, icon: CheckCircle2, tone: 'green' },
    { label: 'Pending', value: data.stats.pending, icon: Clock3, tone: 'amber' },
    { label: 'Overdue', value: data.stats.overdue, icon: AlertTriangle, tone: 'rose' },
  ] : [];

  return (
    <div className="dashboard-page page">
      <div className="page-heading"><div><p className="eyebrow">Overview</p><h1>Welcome back, {user?.name?.split(' ')[0]}</h1><p>Here’s what is happening with your tasks today.</p></div><button className="btn btn-primary" onClick={() => setModal(true)}><Plus size={18} /> Quick add</button></div>
      {loading ? <div className="page-loading"><div className="spinner" /></div> : <>
        <div className="stat-grid">{cards.map(({ label, value, icon: Icon, tone }) => <article className="stat-card" key={label}><div className={`stat-icon ${tone}`}><Icon size={20} /></div><div><span>{label}</span><strong>{value}</strong></div></article>)}</div>
        <div className="dashboard-grid">
          <section className="panel"><div className="panel-head"><div><p className="eyebrow">Recent activity</p><h2>Recent tasks</h2></div><button className="text-button" onClick={() => navigate('/tasks')}>View all <ArrowRight size={15} /></button></div>
            {data.recent.length ? <div className="recent-list">{data.recent.map((task) => <button className="recent-item" key={task.id} onClick={() => navigate('/tasks')}><span className={`task-status-dot ${task.status.toLowerCase()}`} /><div><strong>{task.title}</strong><small>{task.status.replace('_', ' ').toLowerCase()}</small></div><span className={`priority priority-${task.priority.toLowerCase()}`}>{task.priority}</span></button>)}</div> : <div className="empty-state"><ListTodo size={28} /><h3>No tasks yet</h3><p>Create your first task to start making progress.</p><button className="btn btn-primary" onClick={() => setModal(true)}>Create task</button></div>}
          </section>
          <section className="panel today-panel"><div className="stat-icon amber"><CalendarDays size={20} /></div><p>Due today</p><strong>{data.stats.dueToday}</strong><span>tasks need your attention</span><button className="btn btn-secondary" onClick={() => navigate('/tasks')}>Review tasks</button></section>
        </div>
      </>}
      <TaskModal open={modal} onClose={() => setModal(false)} onSave={createTask} />
    </div>
  );
}
