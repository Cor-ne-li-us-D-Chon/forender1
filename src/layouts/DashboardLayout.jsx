import { useState } from 'react';
import { NavLink, Outlet, useNavigate } from 'react-router-dom';
import { CheckSquare2, LayoutDashboard, ListTodo, Settings, LogOut, Menu, X } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import TaskReminderAlerts from '../components/TaskReminderAlerts';

export default function DashboardLayout() {
  const [open, setOpen] = useState(false);
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  async function handleLogout() {
    await logout();
    navigate('/');
  }

  const links = [
    { to: '/dashboard', icon: LayoutDashboard, label: 'Overview' },
    { to: '/tasks', icon: ListTodo, label: 'My Tasks' },
    { to: '/settings', icon: Settings, label: 'Settings' },
  ];

  return (
    <div className="app-shell">
      <TaskReminderAlerts />
      <aside className={`sidebar ${open ? 'sidebar-open' : ''}`}>
        <div className="brand"><span className="brand-mark"><CheckSquare2 size={22} /></span><span>TaskFlow</span><button className="sidebar-close" onClick={() => setOpen(false)}><X size={20} /></button></div>
        <nav>
          {links.map(({ to, icon: Icon, label }) => (
            <NavLink key={to} to={to} onClick={() => setOpen(false)} className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}><Icon size={19} /><span>{label}</span></NavLink>
          ))}
        </nav>
        <div className="sidebar-footer">
          <div className="avatar">{user?.name?.charAt(0)?.toUpperCase()}</div>
          <div className="user-copy"><strong>{user?.name}</strong><span>{user?.email}</span></div>
          <button className="icon-btn" onClick={handleLogout} title="Log out"><LogOut size={18} /></button>
        </div>
      </aside>
      {open && <button className="sidebar-overlay" onClick={() => setOpen(false)} aria-label="Close navigation" />}
      <main className="main">
        <header className="mobile-header"><button className="icon-btn" onClick={() => setOpen(true)}><Menu size={22} /></button><div className="brand"><span className="brand-mark"><CheckSquare2 size={18} /></span><span>TaskFlow</span></div></header>
        <Outlet />
      </main>
    </div>
  );
}
