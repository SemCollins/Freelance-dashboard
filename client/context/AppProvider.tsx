import React, { createContext, useContext, useEffect, useMemo, useState } from "react";
import { formatISO } from "date-fns";

export type Project = {
  id: string;
  name: string;
  status: string;
  deadline: string; // ISO
  image?: string;
};

type AppContextType = {
  projects: Project[];
  addProject: (p: Omit<Project, "id">) => void;
  updateProject: (id: string, patch: Partial<Project>) => void;
  search: string;
  setSearch: (q: string) => void;
};

const AppContext = createContext<AppContextType | null>(null);

const STORAGE_KEY = "app:projects:v1";

const defaultProjects: Project[] = [
  {
    id: "1",
    name: "Project Nova",
    status: "In Progress",
    deadline: formatISO(new Date(Date.now() + 5 * 24 * 60 * 60 * 1000)),
    image: "https://images.unsplash.com/photo-1520975913777-7a39f0f1c0a9?q=80&w=800&auto=format&fit=crop&ixlib=rb-4.0.3&s=1",
  },
  {
    id: "2",
    name: "Branding Kit",
    status: "Planning",
    deadline: formatISO(new Date(Date.now() + 21 * 24 * 60 * 60 * 1000)),
    image: "https://images.unsplash.com/photo-1504384308090-c894fdcc538d?q=80&w=800&auto=format&fit=crop&ixlib=rb-4.0.3&s=2",
  },
  {
    id: "3",
    name: "Landing Page Revamp",
    status: "Review",
    deadline: formatISO(new Date(Date.now() + 12 * 24 * 60 * 60 * 1000)),
    image: "https://images.unsplash.com/photo-1529333166437-7750a6dd5a70?q=80&w=800&auto=format&fit=crop&ixlib=rb-4.0.3&s=3",
  },
  {
    id: "4",
    name: "E-commerce MVP",
    status: "Completed",
    deadline: formatISO(new Date(Date.now() - 2 * 24 * 60 * 60 * 1000)),
    image: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?q=80&w=800&auto=format&fit=crop&ixlib=rb-4.0.3&s=4",
  },
  {
    id: "5",
    name: "Portfolio Refresh",
    status: "In Progress",
    deadline: formatISO(new Date(Date.now() + 30 * 24 * 60 * 60 * 1000)),
    image: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?q=80&w=800&auto=format&fit=crop&ixlib=rb-4.0.3&s=5",
  },
];

export const AppProvider = ({ children }: { children: React.ReactNode }) => {
  const [projects, setProjects] = useState<Project[]>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        return JSON.parse(raw) as Project[];
      }
    } catch (e) {}
    return defaultProjects;
  });

  const [search, setSearch] = useState("");

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(projects));
    } catch (e) {}
  }, [projects]);

  const addProject = (p: Omit<Project, "id">) => {
    const id = String(Date.now());
    setProjects((prev) => [{ id, ...p }, ...prev]);
  };

  const updateProject = (id: string, patch: Partial<Project>) => {
    setProjects((prev) => prev.map((proj) => (proj.id === id ? { ...proj, ...patch } : proj)));
  };

  const value = useMemo(
    () => ({ projects, addProject, updateProject, search, setSearch }),
    [projects, search],
  );

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
};

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error("useApp must be used inside AppProvider");
  return ctx;
}
