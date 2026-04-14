import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { toast } from 'react-hot-toast';
import './Login.css';

export default function Login() {
  const [vitId, setVitId] = useState('');
  const [password, setPassword] = useState('');
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const user = await login(vitId, password);
      toast.success('Logged in successfully!');
      if (user.role === 'student') navigate('/student/dashboard');
      else if (user.role === 'teacher') navigate('/teacher/dashboard');
      else navigate('/admin/dashboard');
    } catch (err) {
      toast.error(err.response?.data?.msg || 'Login failed');
    }
  };

  return (
    <div className="login-root">
      <div className="login-bg-grid" aria-hidden="true" />

      <div className="login-card">

        {/* ── Brand panel ── */}
        <div className="login-brand">
          <div className="login-brand-logo">
            <span className="login-brand-ring" />
            <span className="login-brand-initials">VL</span>
          </div>
          <h1 className="login-brand-name">
            VIT&nbsp;<span className="login-brand-accent">LMS</span>
          </h1>
          <p className="login-brand-tagline">Smart Lab Management System</p>
          <ul className="login-brand-features" aria-hidden="true">
            <li>Lab scheduling &amp; booking</li>
            <li>Attendance tracking</li>
            <li>Real-time availability</li>
          </ul>
        </div>

        {/* ── Form panel ── */}
        <div className="login-form-panel">
          <div className="login-form-header">
            <h2 className="login-form-title">Welcome back</h2>
            <p className="login-form-subtitle">Sign in to your account</p>
          </div>

          <form onSubmit={handleSubmit} className="login-form" noValidate>

            <div className="login-field">
              <label htmlFor="vitId" className="login-label">
                VIT ID / Username
              </label>
              <input
                id="vitId"
                type="text"
                required
                placeholder="21BCE0000"
                value={vitId}
                onChange={(e) => setVitId(e.target.value)}
                className="login-input"
                autoComplete="username"
                spellCheck={false}
              />
            </div>

            <div className="login-field">
              <div className="login-label-row">
                <label htmlFor="password" className="login-label">
                  Password
                </label>
              </div>
              <input
                id="password"
                type="password"
                required
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="login-input"
                autoComplete="current-password"
              />
            </div>

            <button type="submit" className="login-btn">
              Sign in
              <svg
                className="login-btn-icon"
                viewBox="0 0 20 20"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                aria-hidden="true"
              >
                <path
                  d="M4 10h12M11 5l5 5-5 5"
                  stroke="currentColor"
                  strokeWidth="1.75"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </button>

            <p className="login-footer-text">
              No account yet?{' '}
              <Link to="/register" className="login-link">
                Create student account
              </Link>
            </p>

          </form>
        </div>

      </div>
    </div>
  );
}