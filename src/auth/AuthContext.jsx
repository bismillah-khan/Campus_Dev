import React, { createContext, useContext, useMemo, useState } from "react";
import { ALL_ROLES } from "./roles";

const STORAGE_KEY = "campus-auth-state";

const AuthContext = createContext(null);

function readStoredState() {
  const raw = localStorage.getItem(STORAGE_KEY);
  if (!raw) return { isAuthenticated: false, user: null };

  try {
    const parsed = JSON.parse(raw);
    if (!parsed?.isAuthenticated || !parsed?.user) {
      return { isAuthenticated: false, user: null };
    }
    return parsed;
  } catch {
    return { isAuthenticated: false, user: null };
  }
}

function writeStoredState(state) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}

export function AuthProvider({ children }) {
  const [state, setState] = useState(readStoredState);

  const login = (role) => {
    if (!ALL_ROLES.includes(role)) return;
    const next = {
      isAuthenticated: true,
      user: {
        id: crypto.randomUUID(),
        name: `${role} User`,
        role,
        avatar: "",
      },
    };
    setState(next);
    writeStoredState(next);
  };

  const logout = () => {
    const next = { isAuthenticated: false, user: null };
    setState(next);
    writeStoredState(next);
  };

  const value = useMemo(
    () => ({
      isAuthenticated: state.isAuthenticated,
      user: state.user,
      login,
      logout,
    }),
    [state]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used inside AuthProvider");
  }
  return context;
}
