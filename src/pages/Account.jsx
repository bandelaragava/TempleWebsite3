import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import {
  User, Package, Heart, Settings, LogOut, Calendar, Clock,
  CheckCircle, X, Shield, Bell, Eye, EyeOff, Download, FileText, ArrowLeft, Menu
} from 'lucide-react';
import './Account.css';

/* ─── tiny toast helper ──────────────────────────────────────── */
const Toast = ({ msg, type, onClose }) => (
  <div className={`acc-toast acc-toast--${type}`}>
    {type === 'success' ? <CheckCircle size={18} /> : <X size={18} />}
    <span>{msg}</span>
    <button className="acc-toast-close" onClick={onClose}><X size={14} /></button>
  </div>
);

/* ─── receipt modal ──────────────────────────────────────────── */
const ReceiptModal = ({ booking, onClose }) => (
  <div className="acc-modal-backdrop" onClick={onClose}>
    <div className="acc-modal glass-morphism" onClick={e => e.stopPropagation()}>
      <div className="acc-modal-header">
        <FileText size={22} />
        <h3>Booking Receipt</h3>
        <button className="acc-modal-close" onClick={onClose}><X size={20} /></button>
      </div>
      <div className="acc-receipt-body">
        <div className="acc-receipt-row"><span>Booking ID</span><strong>{booking.id}</strong></div>
        <div className="acc-receipt-row"><span>Seva</span><strong>{booking.seva}</strong></div>
        <div className="acc-receipt-row"><span>Date</span><strong>{booking.date}</strong></div>
        <div className="acc-receipt-row"><span>Time</span><strong>{booking.time}</strong></div>
        <div className="acc-receipt-row"><span>Status</span>
          <span className={`b-status-tag ${booking.status.toLowerCase()}`}>{booking.status}</span>
        </div>
        <div className="acc-receipt-row"><span>Amount Paid</span><strong>₹{booking.amount}</strong></div>
        <div className="acc-receipt-row"><span>Payment Mode</span><strong>UPI</strong></div>
      </div>
      <button className="btn-primary w-full mt-20" onClick={onClose}>
        <Download size={16} /> Download PDF (Coming Soon)
      </button>
    </div>
  </div>
);

/* ─── main component ─────────────────────────────────────────── */
const Account = () => {
  const { auth, updateProfile, logout } = useAuth();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('profile');
  const [toast, setToast] = useState(null);
  const [receiptBooking, setReceiptBooking] = useState(null);
  const [showLogoutConfirm, setShowLogoutConfirm] = useState(false);
  const [isMobileOpen, setIsMobileOpen] = useState(false);

  const handleTabClick = (tab) => {
    setActiveTab(tab);
    setIsMobileOpen(false);
  };

  // Profile state defaults from auth
  const [profile, setProfile] = useState({ 
    name: auth?.name || 'Devotee', 
    email: auth?.email || 'devotee@example.com', 
    phone: '+91 9876543210' 
  });
  const [profileSaving, setProfileSaving] = useState(false);

  // Settings state
  const [emailNotif, setEmailNotif] = useState(true);
  const [smsNotif, setSmsNotif] = useState(false);
  const [twoFA, setTwoFA] = useState(false);
  const [showTwoFASetup, setShowTwoFASetup] = useState(false);
  const [twoFACode, setTwoFACode] = useState('');

  const bookings = [
    { id: '#BK-101', seva: 'Rudra Abhishekam', date: 'Oct 24, 2026', time: '7:30 AM', status: 'Confirmed', amount: '501' },
    { id: '#BK-102', seva: 'Deepa Seva',       date: 'Oct 28, 2026', time: '6:00 PM', status: 'Upcoming',  amount: '251' },
  ];

  const showToast = (msg, type = 'success') => {
    setToast({ msg, type });
    setTimeout(() => setToast(null), 3500);
  };

  // ── Profile save ──────────────────────────────────────────────
  const handleProfileSave = (e) => {
    e.preventDefault();
    setProfileSaving(true);
    setTimeout(() => {
      setProfileSaving(false);
      if (updateProfile) updateProfile({ name: profile.name, email: profile.email });
      showToast('Profile updated successfully! 🙏');
    }, 900);
  };

  // ── 2FA enable ───────────────────────────────────────────────
  const handleVerify2FA = () => {
    if (twoFACode === '123456') {
      setTwoFA(true);
      setShowTwoFASetup(false);
      setTwoFACode('');
      showToast('Two-Factor Authentication enabled! 🔐');
    } else {
      showToast('Invalid code. Use 123456 for demo.', 'error');
    }
  };

  // ── Logout ────────────────────────────────────────────────────
  const handleLogout = () => {
    setShowLogoutConfirm(false);
    showToast('You have been logged out. See you soon! 🔱');
    setTimeout(() => {
      logout();
      navigate('/');
    }, 1200);
  };

  // ── Tab content ───────────────────────────────────────────────
  const renderContent = () => {
    switch (activeTab) {
      case 'profile':
        return (
          <>
            <h2>Profile Settings</h2>
            <form className="profile-form" onSubmit={handleProfileSave}>
              <div className="form-group">
                <label>Full Name</label>
                <input type="text" value={profile.name}
                  onChange={e => setProfile({ ...profile, name: e.target.value })} required />
              </div>
              <div className="form-group">
                <label>Email Address</label>
                <input type="email" value={profile.email}
                  onChange={e => setProfile({ ...profile, email: e.target.value })} required />
              </div>
              <div className="form-group">
                <label>Phone Number</label>
                <input type="tel" value={profile.phone}
                  onChange={e => setProfile({ ...profile, phone: e.target.value })} />
              </div>
              <button type="submit" className="btn-primary" disabled={profileSaving}>
                {profileSaving ? 'Saving…' : 'Update Profile'}
              </button>
            </form>
          </>
        );

      case 'bookings':
        return (
          <>
            <h2>My Bookings</h2>
            <div className="bookings-list">
              {bookings.map(b => (
                <div key={b.id} className="booking-item glass-morphism">
                  <div className="b-info">
                    <h3>{b.seva}</h3>
                    <div className="b-meta">
                      <span><Calendar size={14} /> {b.date}</span>
                      <span><Clock size={14} /> {b.time}</span>
                    </div>
                  </div>
                  <div className={`b-status-tag ${b.status.toLowerCase()}`}>{b.status}</div>
                  <button
                    className="btn-secondary sm"
                    onClick={() => setReceiptBooking(b)}
                  >
                    <FileText size={14} /> View Receipt
                  </button>
                </div>
              ))}
            </div>
          </>
        );

      case 'wishlist':
        return (
          <>
            <h2>My Wishlist</h2>
            <div className="wishlist-empty text-center">
              <Heart size={48} className="empty-icon" />
              <p>Your wishlist is empty. Explore our store to add items!</p>
              <button className="btn-primary" onClick={() => navigate('/store')}>Visit Store</button>
            </div>
          </>
        );

      case 'settings':
        return (
          <>
            <h2>Account Settings</h2>
            <div className="settings-options">

              {/* Email notifications */}
              <div className="setting-item">
                <div className="s-info">
                  <h4><Bell size={16} /> Email Notifications</h4>
                  <p>Receive updates about your bookings and temple news.</p>
                </div>
                <label className="switch">
                  <input type="checkbox" checked={emailNotif}
                    onChange={() => {
                      setEmailNotif(v => !v);
                      showToast(`Email notifications ${!emailNotif ? 'enabled' : 'disabled'}`);
                    }} />
                  <span className="slider"></span>
                </label>
              </div>

              {/* SMS notifications */}
              <div className="setting-item">
                <div className="s-info">
                  <h4><Bell size={16} /> SMS Notifications</h4>
                  <p>Get SMS reminders before your seva booking time.</p>
                </div>
                <label className="switch">
                  <input type="checkbox" checked={smsNotif}
                    onChange={() => {
                      setSmsNotif(v => !v);
                      showToast(`SMS notifications ${!smsNotif ? 'enabled' : 'disabled'}`);
                    }} />
                  <span className="slider"></span>
                </label>
              </div>

              {/* Two-Factor Auth */}
              <div className="setting-item">
                <div className="s-info">
                  <h4><Shield size={16} /> Two-Factor Authentication</h4>
                  <p>{twoFA ? 'Your account is protected with 2FA.' : 'Add an extra layer of security to your account.'}</p>
                </div>
                {twoFA ? (
                  <button className="btn-secondary sm" onClick={() => { setTwoFA(false); showToast('2FA disabled', 'error'); }}>
                    Disable
                  </button>
                ) : (
                  <button className="btn-primary sm" onClick={() => setShowTwoFASetup(true)}>
                    Enable
                  </button>
                )}
              </div>

              {/* 2FA setup inline */}
              {showTwoFASetup && !twoFA && (
                <div className="twofa-setup glass-morphism">
                  <p>Enter the 6-digit verification code sent to your phone. <em>(Demo: use <strong>123456</strong>)</em></p>
                  <div className="twofa-row">
                    <input
                      type="text"
                      maxLength={6}
                      placeholder="_ _ _ _ _ _"
                      value={twoFACode}
                      onChange={e => setTwoFACode(e.target.value.replace(/\D/g, ''))}
                      className="twofa-input"
                    />
                    <button className="btn-primary sm" onClick={handleVerify2FA}>Verify</button>
                    <button className="btn-secondary sm" onClick={() => { setShowTwoFASetup(false); setTwoFACode(''); }}>Cancel</button>
                  </div>
                </div>
              )}

              {/* Password Reset */}
              <div className="setting-item">
                <div className="s-info">
                  <h4><Shield size={16} /> Forgot Password?</h4>
                  <p>If you need to reset or change your password, you can request a reset link.</p>
                </div>
                <button className="btn-secondary sm" onClick={() => showToast('Password reset link sent to your registered email address.')}>
                  Reset Password
                </button>
              </div>

            </div>
          </>
        );

      default:
        return <div>Select a tab</div>;
    }
  };

  return (
    <div className="account-page section-padding">
      {/* Toast */}
      {toast && <Toast msg={toast.msg} type={toast.type} onClose={() => setToast(null)} />}

      {/* Receipt modal */}
      {receiptBooking && <ReceiptModal booking={receiptBooking} onClose={() => setReceiptBooking(null)} />}

      {/* Logout confirm modal */}
      {showLogoutConfirm && (
        <div className="acc-modal-backdrop" onClick={() => setShowLogoutConfirm(false)}>
          <div className="acc-modal glass-morphism" onClick={e => e.stopPropagation()}>
            <div className="acc-modal-header">
              <LogOut size={22} />
              <h3>Confirm Logout</h3>
              <button className="acc-modal-close" onClick={() => setShowLogoutConfirm(false)}><X size={20} /></button>
            </div>
            <p style={{ padding: '0 24px 8px', opacity: 0.8 }}>Are you sure you want to log out of your account?</p>
            <div style={{ display: 'flex', gap: '12px', padding: '12px 24px 24px' }}>
              <button className="btn-primary" style={{ flex: 1 }} onClick={handleLogout}>Yes, Logout</button>
              <button className="btn-secondary" style={{ flex: 1 }} onClick={() => setShowLogoutConfirm(false)}>Cancel</button>
            </div>
          </div>
        </div>
      )}

      {/* Devotee Dashboard Mobile Header */}
      <div className="account-mobile-header glass-morphism">
        <button className="menu-toggle-btn" onClick={() => setIsMobileOpen(true)}>
          <Menu size={24} />
        </button>
        <span className="mobile-header-title">Devotee Portal</span>
      </div>

      {isMobileOpen && (
        <div className="sidebar-backdrop" onClick={() => setIsMobileOpen(false)} />
      )}

      <div className="account-grid">
        <aside className={`account-sidebar glass-morphism ${isMobileOpen ? 'mobile-open' : ''}`}>
          <div className="sidebar-header">
            <div className="dashboard-logo" style={{ marginBottom: '30px' }}>
              <span className="logo-icon">🔱</span>
              <div className="logo-text">
                <span className="temple-name">SHIVA SHAKTI</span>
                <span className="temple-tag">Devotee Portal</span>
              </div>
            </div>
            <button className="sidebar-close-btn" onClick={() => setIsMobileOpen(false)}>
              <X size={24} />
            </button>
          </div>
          <button className="dashboard-exit-btn" onClick={() => navigate('/')}>
            <ArrowLeft size={16} /> Back to Main Site
          </button>
          <div className="user-info">
            <div className="user-avatar">🔱</div>
            <div className="user-text">
              <h3>{auth?.name || 'Devotee'}</h3>
              <p>{auth?.email || 'devotee@example.com'}</p>
            </div>
          </div>
          <nav className="account-nav">
            <button className={activeTab === 'profile'  ? 'active' : ''} onClick={() => handleTabClick('profile')}>
              <User size={18} /> Profile
            </button>
            <button className={activeTab === 'bookings' ? 'active' : ''} onClick={() => handleTabClick('bookings')}>
              <Package size={18} /> My Bookings
            </button>
            <button className={activeTab === 'wishlist' ? 'active' : ''} onClick={() => handleTabClick('wishlist')}>
              <Heart size={18} /> Wishlist
            </button>
            <button className={activeTab === 'settings' ? 'active' : ''} onClick={() => handleTabClick('settings')}>
              <Settings size={18} /> Settings
            </button>
            <button className="logout-btn" onClick={() => { setShowLogoutConfirm(true); setIsMobileOpen(false); }}>
              <LogOut size={18} /> Logout
            </button>
          </nav>
        </aside>

        <main className="account-content glass-morphism">
          {renderContent()}
        </main>
      </div>
    </div>
  );
};

export default Account;
