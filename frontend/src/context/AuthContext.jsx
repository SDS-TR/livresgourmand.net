import { createContext, useContext, useMemo, useState } from 'react';

const AuthContext = createContext(null);

const BACK_OFFICE_ROLES = ['editeur', 'gestionnaire', 'administrateur'];

const normalizeRole = (role) => {
  if (role === 'admin') return 'administrateur';
  if (role === 'user') return 'client';
  return role;
};

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(() => {
    const stored = localStorage.getItem('user');
    return stored ? JSON.parse(stored) : null;
  });

  const login = (token, userData) => {
    const normalized = { ...userData, role: normalizeRole(userData.role) };
    localStorage.setItem('token', token);
    localStorage.setItem('user', JSON.stringify(normalized));
    setUser(normalized);
  };

  const logout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    setUser(null);
  };

  const role = normalizeRole(user?.role);

  const value = useMemo(
    () => ({
      user: user ? { ...user, role } : null,
      isAuthenticated: Boolean(user),
      isClient: role === 'client',
      isEditeur: role === 'editeur',
      isGestionnaire: role === 'gestionnaire',
      isAdministrateur: role === 'administrateur',
      isBackOffice: BACK_OFFICE_ROLES.includes(role),
      login,
      logout,
    }),
    [user, role]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth doit être utilisé dans AuthProvider');
  }
  return context;
};
