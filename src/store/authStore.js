// src/store/authStore.js
import { create } from 'zustand';

export const useAuthStore = create((set) => ({
  user: null,
  isAdmin: false,
  loading: true,
  setUser: (user) => set({ user, isAdmin: !!user, loading: false }),
  setLoading: (loading) => set({ loading }),
  logout: () => set({ user: null, isAdmin: false, loading: false }),
}));