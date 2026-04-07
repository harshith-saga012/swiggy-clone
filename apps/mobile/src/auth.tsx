import AsyncStorage from '@react-native-async-storage/async-storage';
import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';
import type { ApiAuthSession } from './api';

interface AuthContextValue {
  session: ApiAuthSession | null;
  setSession: (session: ApiAuthSession | null) => void;
  isHydrated: boolean;
}

const AuthContext = createContext<AuthContextValue | undefined>(undefined);
const SESSION_STORAGE_KEY = 'swiggy-session';

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [session, setSession] = useState<ApiAuthSession | null>(null);
  const [isHydrated, setIsHydrated] = useState(false);

  useEffect(() => {
    let active = true;

    AsyncStorage.getItem(SESSION_STORAGE_KEY)
      .then((storedValue) => {
        if (!active) return;

        if (storedValue) {
          setSession(JSON.parse(storedValue) as ApiAuthSession);
        }
      })
      .catch(() => {
        if (active) {
          setSession(null);
        }
      })
      .finally(() => {
        if (active) {
          setIsHydrated(true);
        }
      });

    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    if (!isHydrated) {
      return;
    }

    if (session) {
      void AsyncStorage.setItem(SESSION_STORAGE_KEY, JSON.stringify(session));
    } else {
      void AsyncStorage.removeItem(SESSION_STORAGE_KEY);
    }
  }, [isHydrated, session]);

  const value = useMemo(() => ({ session, setSession, isHydrated }), [isHydrated, session]);

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);

  if (!context) {
    throw new Error('useAuth must be used within AuthProvider');
  }

  return context;
}