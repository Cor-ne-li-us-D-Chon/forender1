import { Link } from 'react-router-dom';
import { CheckSquare2, ArrowRight, Zap, ShieldCheck, BarChart3, Check, Menu } from 'lucide-react';

export default function Landing() {
  return (
    <div className="landing">
      <header className="landing-nav">
        <Link className="brand" to="/"><span className="brand-mark"><CheckSquare2 size={21} /></span><span>TaskFlow</span></Link>
        <nav><a href="#features">Features</a><Link to="/login">Log in</Link><Link className="btn btn-primary btn-small" to="/register">Get started</Link></nav>
        <Link className="mobile-menu" to="/login" aria-label="Log in"><Menu size={22} /></Link>
      </header>
      <main>
        <section className="hero-section">
          <div className="hero-copy">
            <div className="announcement"><span>New</span> Smarter task planning is here <ArrowRight size={14} /></div>
            <h1>Turn your busy days into <em>clear progress.</em></h1>
            <p>Plan work, stay focused, and bring every project across the finish line with one beautifully simple workspace.</p>
            <div className="hero-actions"><Link className="btn btn-primary" to="/register">Start for free <ArrowRight size={18} /></Link><a className="btn btn-secondary" href="#features">Explore features</a></div>
            <div className="proof"><span><Check size={15} /> Free to get started</span><span><Check size={15} /> No credit card</span></div>
          </div>
          <div className="hero-preview">
            <div className="preview-top"><span className="preview-dots"><i /><i /><i /></span><span>Today</span><span className="preview-avatar">A</span></div>
            <div className="preview-body">
              <p>Good morning, Alex</p><h3>Let’s make progress</h3>
              <div className="preview-stats"><div><span>12</span><small>Total tasks</small></div><div><span>8</span><small>Completed</small></div><div><span>4</span><small>In progress</small></div></div>
              <div className="preview-task"><button className="task-check checked"><Check size={13} /></button><div><strong>Review campaign brief</strong><small>Completed 9:30 AM</small></div><b>High</b></div>
              <div className="preview-task"><button className="task-check" /><div><strong>Prepare weekly report</strong><small>Due today</small></div><b className="medium">Medium</b></div>
            </div>
          </div>
        </section>
        <section className="features" id="features">
          <p className="eyebrow">Everything in one place</p><h2>Less managing. More getting done.</h2>
          <div className="feature-grid">
            <article><span><Zap /></span><h3>Move with momentum</h3><p>Capture ideas quickly and organize every next step without slowing down.</p></article>
            <article><span><ShieldCheck /></span><h3>Stay in control</h3><p>Set priorities, deadlines, and statuses so nothing important slips away.</p></article>
            <article><span><BarChart3 /></span><h3>See real progress</h3><p>Turn daily activity into clear, motivating progress summaries.</p></article>
          </div>
        </section>
      </main>
      <footer><Link className="brand" to="/"><span className="brand-mark"><CheckSquare2 size={20} /></span><span>TaskFlow</span></Link><p>© 2026 TaskFlow. Built for focused teams.</p></footer>
    </div>
  );
}
