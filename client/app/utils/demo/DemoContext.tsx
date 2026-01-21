'use client';

import { createContext, useContext, useState, ReactNode } from 'react';

export const DEMO_MODE = process.env.NEXT_PUBLIC_DEMO_MODE === 'true';

interface DemoContextType {
  role: 'admin' | 'volunteer' | null;
  login: (role: 'admin' | 'volunteer') => void;
  logout: () => void;
}

const DemoContext = createContext<DemoContextType | null>(null);

export function DemoProvider({ children }: { children: ReactNode }) {
  const [role, setRole] = useState<'admin' | 'volunteer' | null>(null);

  const login = (r: 'admin' | 'volunteer') => setRole(r);
  const logout = () => setRole(null);

  return (
    <DemoContext.Provider value={{ role, login, logout }}>
      {children}
    </DemoContext.Provider>
  );
}

export function useDemoContext() {
  return useContext(DemoContext);
}
