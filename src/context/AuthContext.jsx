import React, { createContext, useContext, useState, useEffect } from 'react';

const AuthContext = createContext(null);

/* ─── demo credentials ─────────────────────────────────────────
   User  : any email + password  (min 6 chars)   → "devotee" role
   Admin : admin@temple.org  /  Shiva@2026!       → "admin" role
──────────────────────────────────────────────────────────────── */
const ADMIN_EMAIL = 'admin@temple.org';
const ADMIN_PASSWORD = 'Shiva@2026!';

export const AuthProvider = ({ children }) => {
  // Restore session on page reload
  const [auth, setAuth] = useState(() => {
    try {
      const saved = sessionStorage.getItem('temple_auth');
      return saved ? JSON.parse(saved) : null;
    } catch {
      return null;
    }
  });

  // Persist session
  useEffect(() => {
    if (auth) {
      sessionStorage.setItem('temple_auth', JSON.stringify(auth));
    } else {
      sessionStorage.removeItem('temple_auth');
    }
  }, [auth]);

  /** Login as devotee (user).
   *  Returns { ok: true } or { ok: false, message: string }
   */
  const loginUser = (email, password) => {
    if (!email || !password)
      return { ok: false, message: 'Please fill in all fields.' };
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email))
      return { ok: false, message: 'Enter a valid email address.' };
    if (password.length < 6)
      return { ok: false, message: 'Password must be at least 6 characters.' };

    setAuth({ role: 'user', email, name: email.split('@')[0] });
    return { ok: true };
  };

  /** Login as admin.
   *  Returns { ok: true } or { ok: false, message: string }
   */
  const loginAdmin = (email, password) => {
    if (!email || !password)
      return { ok: false, message: 'Please fill in all fields.' };
    if (email !== ADMIN_EMAIL || password !== ADMIN_PASSWORD)
      return { ok: false, message: 'Invalid admin credentials.' };

    setAuth({ role: 'admin', email, name: 'Mahant Ji' });
    return { ok: true };
  };

  const updateProfile = (updates) => {
    if (auth) {
      setAuth({ ...auth, ...updates });
    }
  };

  const logout = () => setAuth(null);

  return (
    <AuthContext.Provider value={{ auth, loginUser, loginAdmin, updateProfile, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
