import { create } from 'zustand';
import {
  fetchProjects as apiFetchProjects,
  fetchLeaderboard as apiFetchLeaderboard,
  fetchUser as apiFetchUser,
} from '../api';

const createUserSlice = (set) => ({
  user: null,
  userLoading: false,
  userError: null,
  fetchUser: async () => {
    set({ userLoading: true, userError: null });
    try {
      const user = await apiFetchUser();
      set({ user, userLoading: false });
    } catch (error) {
      set({ userError: error.message, userLoading: false });
    }
  },
});

const createProjectSlice = (set) => ({
  projects: [],
  selectedProject: null,
  projectsLoading: false,
  projectsError: null,
  fetchProjects: async () => {
    set({ projectsLoading: true, projectsError: null });
    try {
      const projects = await apiFetchProjects();
      set({ projects, projectsLoading: false });
    } catch (error) {
      set({ projectsError: error.message, projectsLoading: false });
    }
  },
  selectProject: (project) => set({ selectedProject: project }),
});

const createLeaderboardSlice = (set) => ({
  leaderboardUsers: [],
  leaderboardLoading: false,
  leaderboardError: null,
  fetchLeaderboard: async () => {
    set({ leaderboardLoading: true, leaderboardError: null });
    try {
      const leaderboardUsers = await apiFetchLeaderboard();
      set({ leaderboardUsers, leaderboardLoading: false });
    } catch (error) {
      set({ leaderboardError: error.message, leaderboardLoading: false });
    }
  },
});

const createUiSlice = (set) => ({
  activeMenu: 'dashboard',
  mobileSidebarOpen: false,
  setMobileSidebarOpen: (open) => set({ mobileSidebarOpen: open }),
  setActiveMenu: (activeMenu) => set({ activeMenu, mobileSidebarOpen: false }),
});

const useStore = create((...args) => ({
  ...createUserSlice(...args),
  ...createProjectSlice(...args),
  ...createLeaderboardSlice(...args),
  ...createUiSlice(...args),
}));

export default useStore;
