'use client';
import { LoginResponse } from '@/interfaces/auth';
import { LocalStorageService } from '@/services/local-storage-service';
import {
  createContext,
  useContext,
  useEffect,
  useState,
  useCallback,
} from 'react';

type AuthContextType = {
  token: string | null;
  isAuthenticated: boolean;
  onLogin: (data: LoginResponse) => void;
  onLogout: () => void;
};

const AuthContext = createContext<AuthContextType | null>(null);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [token, setToken] = useState<string | null>(null);

  // Load from localStorage on mount
  useEffect(() => {
    const stored = localStorage.getItem('token');
    if (stored) setToken(stored);
  }, []);

  const onLogin = useCallback((data: LoginResponse) => {
    LocalStorageService.set('token', data.data.accessToken);
    LocalStorageService.set('refreshToken', data.data.refreshToken);
    LocalStorageService.set('userId', data.data.user.id);
    setToken(data.data.accessToken);
  }, []);

  const onLogout = useCallback(() => {
    LocalStorageService.clear();
    setToken(null);
  }, []);

  return (
    <AuthContext.Provider
      value={{ token, isAuthenticated: !!token, onLogin, onLogout }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
}
