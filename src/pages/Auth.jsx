import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { CheckSquare2, Eye, EyeOff, ArrowLeft } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

export default function Auth({ mode }) {
  const registerMode = mode === 'register';
  const [form, setForm] = useState({ name: '', email: '', password: '', confirmPassword: '' });
  const [show, setShow] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const { login, register } = useAuth();
  const navigate = useNavigate();

  async function submit(event) {
    event.preventDefault();
    setError('');
    if (registerMode && form.password !== form.confirmPassword) return setError('Passwords do not match');
    setLoading(true);
    try {
      if (registerMode) await register({ name: form.name, email: form.email, password: form.password });
      else await login({ email: form.email, password: form.password });
      navigate('/dashboard');
    } catch (err) {
      setError(err.response?.data?.message || 'Something went wrong');
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="auth-page">
      <div className="auth-aside"><Link className="brand auth-brand" to="/"><span className="brand-mark"><CheckSquare2 size={21} /></span><span>TaskFlow</span></Link><div><p>YOUR WORK, ORGANIZED</p><h2>One place for every plan, priority, and win.</h2></div><span>© 2026 TaskFlow</span></div>
      <main className="auth-main">
        <Link className="back-link" to="/"><ArrowLeft size={16} /> Back to home</Link>
        <form className="auth-form" onSubmit={submit}>
          <p className="eyebrow">{registerMode ? 'Create your account' : 'Welcome back'}</p>
          <h1>{registerMode ? 'Start getting things done' : 'Log in to TaskFlow'}</h1>
          {error && <div className="form-error">{error}</div>}
          {registerMode && <label>Full name<input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} placeholder="Alex Morgan" required /></label>}
          <label>Email address<input type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} placeholder="you@example.com" required /></label>
          <label>Password<div className="password-input"><input type={show ? 'text' : 'password'} value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} placeholder={registerMode ? 'At least 8 characters' : 'Enter your password'} required /><button type="button" onClick={() => setShow(!show)}>{show ? <EyeOff size={18} /> : <Eye size={18} />}</button></div></label>
          {registerMode && <label>Confirm password<input type={show ? 'text' : 'password'} value={form.confirmPassword} onChange={(e) => setForm({ ...form, confirmPassword: e.target.value })} placeholder="Repeat your password" required /></label>}
          <button className="btn btn-primary auth-submit" disabled={loading}>{loading ? 'Please wait...' : registerMode ? 'Create account' : 'Log in'} </button>
          <p className="auth-switch">{registerMode ? 'Already have an account?' : 'New to TaskFlow?'} <Link to={registerMode ? '/login' : '/register'}>{registerMode ? 'Log in' : 'Create an account'}</Link></p>
        </form>
      </main>
    </div>
  );
}
