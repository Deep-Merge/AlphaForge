"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { getUserById, getUsers } from "@/lib/selectors";
import type { User, UserRole } from "@/lib/types";

interface RoleContextValue {
  user: User;
  setUserId: (id: string) => void;
  users: User[];
  role: UserRole;
}

const RoleContext = createContext<RoleContextValue | null>(null);

const STORAGE_KEY = "alphaforge-demo-user";

export function RoleProvider({ children }: { children: ReactNode }) {
  const users = useMemo(() => getUsers(), []);
  const [userId, setUserIdState] = useState(users[0].id);

  useEffect(() => {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored && users.some((u) => u.id === stored)) {
      setUserIdState(stored);
    }
  }, [users]);

  const setUserId = useCallback((id: string) => {
    setUserIdState(id);
    localStorage.setItem(STORAGE_KEY, id);
  }, []);

  const user = getUserById(userId);

  const value = useMemo(
    () => ({ user, setUserId, users, role: user.role }),
    [user, setUserId, users]
  );

  return <RoleContext.Provider value={value}>{children}</RoleContext.Provider>;
}

export function useRole() {
  const ctx = useContext(RoleContext);
  if (!ctx) throw new Error("useRole must be used within RoleProvider");
  return ctx;
}
