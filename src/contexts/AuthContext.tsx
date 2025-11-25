import React, { createContext, useContext, useState, useEffect } from 'react';
import api from '@/lib/axios';

interface AuthContextType {
  isAuthenticated: boolean;
  role: 'customer' | 'admin' | null;
  loading: boolean;
  login: (email: string, password: string, role: 'customer' | 'admin') => Promise<void>;
  register: (name: string, email: string, password: string) => Promise<void>;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [role, setRole] = useState<'customer' | 'admin' | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const token = localStorage.getItem('token');
    const savedRole = localStorage.getItem('role') as 'customer' | 'admin' | null;
    
    if (token && savedRole) {
      setIsAuthenticated(true);
      setRole(savedRole);
    }
    
    setLoading(false);
  }, []);

  const login = async (email: string, password: string, selectedRole: 'customer' | 'admin') => {
    const response = await api.post('/auth/login', { email, password, role: selectedRole });
    const { token, role: userRole } = response.data;
    
    localStorage.setItem('token', token);
    localStorage.setItem('role', userRole);
    
    setIsAuthenticated(true);
    setRole(userRole);
  };

  const register = async (name: string, email: string, password: string) => {
    await api.post('/auth/register', { name, email, password });
  };

  const logout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('role');
    setIsAuthenticated(false);
    setRole(null);
  };

  return (
    <AuthContext.Provider value={{ isAuthenticated, role, loading, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
