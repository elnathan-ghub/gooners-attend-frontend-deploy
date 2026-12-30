import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';
import type { User, UserRole } from '../types/attendance';

const STORAGE_KEY = 'gooners_attend_auth_v1';

interface AuthState {
  user: User | null;
  token: string | null;
}

interface AuthContextValue {
  user: User | null;
  token: string | null;
  isAuthenticated: boolean;
  login: (email: string, role?: UserRole) => void;
  register: (name: string, email: string, identifier: string, role: UserRole) => void;
  logout: () => void;
  switchPreviewRole: (role: UserRole) => void;
}

const AuthContext = createContext<AuthContextValue | null>(null);

function readInitialAuth(): AuthState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return { user: null, token: null };
    return JSON.parse(raw) as AuthState;
  } catch {
    return { user: null, token: null };
  }
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<AuthState>(readInitialAuth);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignore storage quota/private mode errors
    }
  }, [state]);

  const value = useMemo<AuthContextValue>(
    () => ({
      user: state.user,
      token: state.token,
      isAuthenticated: Boolean(state.user),
      login(email, role = 'student') {
        const cleanEmail = email.trim().toLowerCase();
        const inferredRole: UserRole =
          cleanEmail.includes('lect') || cleanEmail.includes('prof') ? 'lecturer' : role;
        const user: User = {
          id: inferredRole === 'lecturer' ? 'l1' : '22270484',
          name: inferredRole === 'lecturer' ? 'Dr. Course Lecturer' : 'Sawyerr Prince Elnathan Akilakpa',
          email: cleanEmail,
          role: inferredRole,
          identifier: inferredRole === 'lecturer' ? 'STAFF-323' : '22270484',
        };
        setState({ user, token: 'mock-session-token' });
      },
      register(name, email, identifier, role) {
        const user: User = {
          id: identifier.trim() || crypto.randomUUID(),
          name: name.trim(),
          email: email.trim().toLowerCase(),
          role,
          identifier: identifier.trim(),
        };
        setState({ user, token: 'mock-session-token' });
      },
      logout() {
        setState({ user: null, token: null });
      },
      switchPreviewRole(role) {
        setState((prev) => {
          const base = prev.user ?? {
            id: role === 'lecturer' ? 'l1' : '22270484',
            name: role === 'lecturer' ? 'Dr. Course Lecturer' : 'Sawyerr Prince Elnathan Akilakpa',
            email: 'peasawyerr@st.ug.edu.gh',
            role,
            identifier: role === 'lecturer' ? 'STAFF-323' : '22270484',
          };
          return {
            user: { ...base, role },
            token: prev.token ?? 'preview-token',
          };
        });
      },
    }),
    [state],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth(): AuthContextValue {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used inside AuthProvider');
  return ctx;
}