import { create } from "zustand";
import { Theme } from "../types";

interface AppState {
  theme: Theme;
  sidebarOpen: boolean;
  searchQuery: string;
  activeConsoleTab: "activity" | "verification";
  statusFilter: string;
  visibleColumns: string[];
  isLoading: boolean;

  toggleTheme: () => void;
  toggleSidebar: () => void;
  setSidebarOpen: (open: boolean) => void;
  setSearchQuery: (query: string) => void;
  setActiveConsoleTab: (tab: "activity" | "verification") => void;
  setStatusFilter: (filter: string) => void;
  setVisibleColumns: (columns: string[]) => void;
  setIsLoading: (loading: boolean) => void;
}

export const useAppStore = create<AppState>((set) => ({
  theme: "dark",
  sidebarOpen: false,
  searchQuery: "",
  activeConsoleTab: "activity",
  statusFilter: "All",
  visibleColumns: [
    "name",
    "type",
    "status",
    "progress",
    "vulnerabilities",
    "lastScan",
  ],
  isLoading: false,

  toggleTheme: () =>
    set((state) => ({ theme: state.theme === "dark" ? "light" : "dark" })),
  toggleSidebar: () => set((state) => ({ sidebarOpen: !state.sidebarOpen })),
  setSidebarOpen: (open) => set({ sidebarOpen: open }),
  setSearchQuery: (query) => set({ searchQuery: query }),
  setActiveConsoleTab: (tab) => set({ activeConsoleTab: tab }),
  setStatusFilter: (filter) => set({ statusFilter: filter }),
  setVisibleColumns: (columns) => set({ visibleColumns: columns }),
  setIsLoading: (loading) => set({ isLoading: loading }),
}));