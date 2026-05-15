import React, { useState } from 'react';
import { useNavigate, useLocation, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Eye, EyeOff, Shield, User, LogIn, CheckCircle } from 'lucide-react';
import './Login.css';

const Login = () => {
  const { auth, loginUser, loginAdmin, logout } = useAuth();
  const navigate  = useNavigate();
  const location  = useLocation();

  const [tab, setTab]       = useState('user');   // 'user' | 'admin'
  const [email, setEmail]   = useState('');
  const [password, setPass] = useState('');
  const [showPw, setShowPw] = useState(false);
  const [error, setError]   = useState('');
  const [loading, setLoading] = useState(false);

  // Forgot password state
  const [isResetting, setIsResetting] = useState(false);
  const [resetSuccess, setResetSuccess] = useState(false);
  const [resetEmail, setResetEmail] = useState('');
  const [newPassword, setNewPassword] = useState('');

  // Where to redirect after login
  const from = location.state?.from || (tab === 'admin' ? '/admin' : '/account');

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    setTimeout(() => {
      const result = tab === 'admin'
        ? loginAdmin(email, password)
        : loginUser(email, password);

      if (result.ok) {
        navigate(tab === 'admin' ? '/admin' : '/account', { replace: true });
      } else {
        setError(result.message);
      }
      setLoading(false);
    }, 600); // small delay for realism
  };

  const switchTab = (t) => {
    setTab(t);
    setEmail('');
    setPass('');
    setError('');
    setIsResetting(false);
    setResetSuccess(false);
  };

  const handleForgotPassword = (e) => {
    e.preventDefault();
    setIsResetting(true);
    setResetSuccess(false);
    setError('');
    setResetEmail(email); // prefill if available
    setNewPassword('');
  };

  const handleResetSubmit = (e) => {
    e.preventDefault();
    setError('');
    if (!resetEmail || !newPassword) {
      setError('Please fill in all fields.');
      return;
    }
    if (newPassword.length < 6) {
      setError('New password must be at least 6 characters.');
      return;
    }
    
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setResetSuccess(true);
    }, 600);
  };

  if (auth) {
    return (
      <div className="login-page">
        <div className="login-card glass-morphism" style={{ textAlign: 'center' }}>
          <div className="login-logo">🔱</div>
          <CheckCircle size={48} color="#4caf50" style={{ margin: '0 auto 1rem' }} />
          <h1 className="login-title">Already Logged In</h1>
          <p className="login-sub">You are currently logged in as <strong>{auth.name}</strong> ({auth.role}).</p>
          <div style={{ marginTop: '2rem', display: 'flex', gap: '1rem', justifyContent: 'center' }}>
            <button className="btn-primary" onClick={() => navigate(auth.role === 'admin' ? '/admin' : '/account')}>
              Go to Dashboard
            </button>
            <button className="btn-secondary" onClick={logout} style={{ padding: '0.75rem 1.5rem', borderRadius: '8px', border: '1px solid #ccc', background: 'transparent', cursor: 'pointer' }}>
              Logout
            </button>
          </div>
        </div>
      </div>
    );
  }

  if (isResetting) {
    return (
      <div className="login-page">
        <div className="login-card glass-morphism">
          <div className="login-logo">🔱</div>
          <h1 className="login-title">Reset Password</h1>
          
          {resetSuccess ? (
            <div style={{ textAlign: 'center', marginTop: '1rem' }}>
              <CheckCircle size={48} color="#4caf50" style={{ margin: '0 auto 1rem' }} />
              <p className="login-sub" style={{ color: '#4caf50', marginBottom: '2rem' }}>
                Your password has been reset successfully!
              </p>
              <button 
                className="btn-primary login-btn" 
                onClick={() => {
                  setIsResetting(false);
                  setResetSuccess(false);
                  setEmail(resetEmail);
                  setPass(newPassword);
                }}
              >
                Back to Login
              </button>
            </div>
          ) : (
            <>
              <p className="login-sub">Enter your email and create a new password.</p>
              {error && <div className="login-error">{error}</div>}
              
              <form className="login-form" onSubmit={handleResetSubmit} noValidate>
                <div className="lf-group">
                  <label>Email Address</label>
                  <input
                    type="email"
                    placeholder="your@email.com"
                    value={resetEmail}
                    onChange={e => setResetEmail(e.target.value)}
                    autoComplete="email"
                    required
                  />
                </div>

                <div className="lf-group">
                  <label>New Password</label>
                  <div className="lf-pw-wrap">
                    <input
                      type={showPw ? 'text' : 'password'}
                      placeholder="Min. 6 characters"
                      value={newPassword}
                      onChange={e => setNewPassword(e.target.value)}
                      autoComplete="new-password"
                      required
                    />
                    <button
                      type="button"
                      className="lf-eye"
                      onClick={() => setShowPw(v => !v)}
                      tabIndex={-1}
                    >
                      {showPw ? <EyeOff size={18} /> : <Eye size={18} />}
                    </button>
                  </div>
                </div>

                <button
                  type="submit"
                  className="btn-primary login-btn"
                  disabled={loading}
                  style={{ marginTop: '1rem' }}
                >
                  {loading ? 'Resetting...' : 'Reset Password'}
                </button>
              </form>

              <button
                className="login-back"
                onClick={() => setIsResetting(false)}
                style={{ marginTop: '1.5rem' }}
              >
                ← Back to Login
              </button>
            </>
          )}
        </div>
      </div>
    );
  }

  return (
    <div className="login-page">
      <div className="login-card glass-morphism">

        {/* Logo */}
        <div className="login-logo">🔱</div>
        <h1 className="login-title">
          {tab === 'admin' ? 'Admin Login' : 'Devotee Login'}
        </h1>
        <p className="login-sub">
          {tab === 'admin'
            ? 'Restricted access — authorised personnel only'
            : 'Sign in to access your seva bookings & profile'}
        </p>

        {/* Tab switcher */}
        <div className="login-tabs">
          <button
            className={`ltab ${tab === 'user' ? 'active' : ''}`}
            onClick={() => switchTab('user')}
          >
            <User size={16} /> Devotee
          </button>
          <button
            className={`ltab ${tab === 'admin' ? 'active' : ''}`}
            onClick={() => switchTab('admin')}
          >
            <Shield size={16} /> Admin
          </button>
        </div>

        {/* Error */}
        {error && <div className="login-error">{error}</div>}

        {/* Form */}
        <form className="login-form" onSubmit={handleSubmit} noValidate>
          <div className="lf-group">
            <label>Email Address</label>
            <input
              type="email"
              placeholder={tab === 'admin' ? 'admin@temple.org' : 'your@email.com'}
              value={email}
              onChange={e => setEmail(e.target.value)}
              autoComplete="email"
              required
            />
          </div>

          <div className="lf-group">
            <label>Password</label>
            <div className="lf-pw-wrap">
              <input
                type={showPw ? 'text' : 'password'}
                placeholder={tab === 'admin' ? '••••••••••' : 'Min. 6 characters'}
                value={password}
                onChange={e => setPass(e.target.value)}
                autoComplete="current-password"
                required
              />
              <button
                type="button"
                className="lf-eye"
                onClick={() => setShowPw(v => !v)}
                tabIndex={-1}
              >
                {showPw ? <EyeOff size={18} /> : <Eye size={18} />}
              </button>
            </div>
            <div style={{ textAlign: 'right', marginTop: '0.5rem' }}>
              <a href="#" onClick={handleForgotPassword} style={{ fontSize: '0.85rem', color: '#ff9800', textDecoration: 'none' }}>
                Forgot Password?
              </a>
            </div>
          </div>

          {/* Admin hint */}
          {tab === 'admin' && (
            <p className="login-hint">
              Demo — Email: <strong>admin@temple.org</strong> &nbsp;|&nbsp; Password: <strong>Shiva@2026!</strong>
            </p>
          )}

          {tab === 'user' && (
            <p className="login-hint">
              Demo — Use any valid email &amp; a password of 6+ characters.
            </p>
          )}

          <button
            type="submit"
            className="btn-primary login-btn"
            disabled={loading}
          >
            {loading ? 'Signing in…' : <><LogIn size={18} /> Sign In</>}
          </button>
        </form>

        {/* Back link */}
        <button
          className="login-back"
          onClick={() => navigate('/')}
        >
          ← Back to Home
        </button>
      </div>
    </div>
  );
};

export default Login;
