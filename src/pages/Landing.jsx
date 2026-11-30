import { Link } from 'react-router-dom';
import {
  ArrowRight,
  BarChart3,
  CalendarDays,
  Check,
  CheckSquare2,
  ChevronDown,
  LayoutDashboard,
  Menu,
  MessageSquare,
  Plus,
  ShieldCheck,
  Users,
  Zap,
} from 'lucide-react';

const boardColumns = [
  {
    name: 'To do',
    count: '05',
    color: 'sand',
    tasks: [
      { title: 'Outline the new homepage', priority: 'Medium', due: 'Dec 12', avatar: 'A' },
      { title: 'Review feedback notes', priority: 'High', due: 'Dec 14', avatar: 'M' },
      { title: 'Write launch checklist', priority: 'Low', due: 'Dec 16', avatar: 'J' },
    ],
  },
  {
    name: 'In progress',
    count: '03',
    color: 'blue',
    tasks: [
      { title: 'Polish the landing page', priority: 'High', due: 'Dec 13', avatar: 'M' },
      { title: 'Prepare the release plan', priority: 'Medium', due: 'Dec 15', avatar: 'A' },
    ],
  },
  {
    name: 'Done',
    count: '04',
    color: 'green',
    tasks: [
      { title: 'Create project brief', priority: 'Medium', due: 'Dec 10', avatar: 'J' },
      { title: 'Choose a color palette', priority: 'Low', due: 'Dec 11', avatar: 'M' },
    ],
  },
  {
    name: 'Later',
    count: '02',
    color: 'rose',
    tasks: [
      { title: 'Plan the next review', priority: 'Low', due: 'Dec 18', avatar: 'A' },
      { title: 'Collect final notes', priority: 'Medium', due: 'Dec 20', avatar: 'J' },
    ],
  },
];

const features = [
  {
    icon: Zap,
    title: 'Keep work in one place',
    description: 'Bring your tasks, notes, and next steps into a workspace that is easy to scan.',
  },
  {
    icon: ShieldCheck,
    title: 'Know what needs attention',
    description: 'Use priorities and due dates to make the important work stand out.',
  },
  {
    icon: BarChart3,
    title: 'See steady progress',
    description: 'A simple overview helps you pick up where you left off and keep moving.',
  },
];

function BoardPreview() {
  return (
    <div className="hero-visual" aria-label="TaskFlow project board preview">
      <div className="project-window" aria-hidden="true">
        <div className="project-window-top">
          <strong>New project</strong>
          <span className="project-step">
            <span><Check size={11} /></span>
            Project title
          </span>
        </div>
        <div className="project-window-body">
          <aside className="project-rail">
            <span className="mini-mark"><CheckSquare2 size={17} /></span>
            <LayoutDashboard size={14} />
            <CheckSquare2 size={14} />
            <CalendarDays size={14} />
            <MessageSquare size={14} />
          </aside>
          <div className="project-details">
            <div className="project-heading">
              <span className="project-symbol"><Users size={15} /></span>
              <strong>Project details</strong>
            </div>
            <div className="project-input">
              <span>Project name</span>
              <strong>Website refresh</strong>
            </div>
            <div className="project-input project-input-short">
              <span>Keep the team in sync</span>
              <span className="project-toggle"><i /></span>
            </div>
          </div>
        </div>
      </div>

      <div className="board-window" aria-hidden="true">
        <aside className="board-rail">
          <span className="mini-mark"><CheckSquare2 size={18} /></span>
          <span className="rail-active"><LayoutDashboard size={16} /></span>
          <span><CheckSquare2 size={16} /></span>
          <span><CalendarDays size={16} /></span>
          <span><MessageSquare size={16} /></span>
          <span><Users size={16} /></span>
        </aside>
        <div className="board-main">
          <div className="board-topbar">
            <div className="board-title">
              <span className="board-back">&lsaquo;</span>
              <div>
                <strong>Website refresh</strong>
                <small>PROJECT BOARD</small>
              </div>
            </div>
            <div className="board-people" aria-hidden="true">
              <span className="person person-one">A</span>
              <span className="person person-two">M</span>
              <span className="person person-three">J</span>
              <span className="person-count">+2</span>
            </div>
          </div>
          <div className="board-toolbar">
            <span className="board-filter">All tasks <ChevronDown size={12} /></span>
            <span className="board-filter">This project <ChevronDown size={12} /></span>
            <button type="button" className="board-add"><Plus size={14} /> Add task</button>
          </div>
          <div className="kanban-scroll">
            <div className="kanban-grid">
              {boardColumns.map((column) => (
                <section className="board-column" key={column.name}>
                  <div className="column-heading">
                    <span className={`column-dot ${column.color}`} />
                    <strong>{column.name}</strong>
                    <small>{column.count}</small>
                    <Plus size={13} />
                  </div>
                  {column.tasks.map((task) => (
                    <article className="demo-task" key={task.title}>
                      <strong>{task.title}</strong>
                      <div className="demo-task-meta">
                        <span className={`priority-pill ${task.priority.toLowerCase()}`}>{task.priority}</span>
                        <span className="due-pill">{task.due}</span>
                        <span className={`task-person person-${task.avatar.toLowerCase()}`}>{task.avatar}</span>
                      </div>
                    </article>
                  ))}
                </section>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function Landing() {
  return (
    <div className="landing landing-dark">
      <header className="landing-nav">
        <Link className="brand" to="/" aria-label="TaskFlow home">
          <span className="brand-mark"><CheckSquare2 size={22} /></span>
          <span>TaskFlow</span>
        </Link>
        <nav>
          <a href="#features">Why TaskFlow</a>
          <Link to="/login">Log in</Link>
          <Link className="btn btn-primary btn-small" to="/register">Get started</Link>
        </nav>
        <Link className="mobile-menu" to="/login" aria-label="Log in">
          <Menu size={22} />
        </Link>
      </header>

      <main>
        <section className="hero-section landing-hero">
          <div className="hero-copy">
            <p className="hero-kicker">TASKS, PROJECTS, PROGRESS</p>
            <h1>TaskFlow</h1>
            <p>A clearer place to plan work, track tasks, and keep moving.</p>
            <ul className="hero-points">
              <li><span><Check size={18} /></span>Keep every task in one place</li>
              <li><span><Check size={18} /></span>See what needs your attention</li>
              <li><span><Check size={18} /></span>Make progress at your own pace</li>
            </ul>
            <div className="hero-actions">
              <Link className="btn btn-primary" to="/register">Create your workspace <ArrowRight size={17} /></Link>
              <Link className="hero-signin" to="/login">Already using TaskFlow? Log in</Link>
            </div>
          </div>
          <BoardPreview />
        </section>

        <section className="features" id="features">
          <p className="eyebrow">A little more focus, every day</p>
          <h2>Make room for the work that matters.</h2>
          <div className="feature-grid">
            {features.map(({ icon: Icon, title, description }) => (
              <article key={title}>
                <span><Icon size={21} /></span>
                <h3>{title}</h3>
                <p>{description}</p>
              </article>
            ))}
          </div>
        </section>
      </main>

      <footer>
        <Link className="brand" to="/">
          <span className="brand-mark"><CheckSquare2 size={20} /></span>
          <span>TaskFlow</span>
        </Link>
        <p>© 2026 TaskFlow. A calmer way to get things done.</p>
      </footer>
    </div>
  );
}
