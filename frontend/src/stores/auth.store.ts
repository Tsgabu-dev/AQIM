import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';
import type { UserProfile } from '../types/user';

interface AuthState {
  accessToken: string | null;
  isAuthenticated: boolean;
  user: UserProfile | null;

  setAccessToken: (token: string) => void;
  setUser: (user: UserProfile) => void;
  logout: () => void;
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      accessToken: null,
      isAuthenticated: false,
      user: null,

      setAccessToken: (token) =>
        set({
          accessToken: token,
          isAuthenticated: true,
        }),

      setUser: (user) =>
        set({
          user,
        }),

      logout: () =>
        set({
          accessToken: null,
          isAuthenticated: false,
          user: null,
        }),
    }),
    {
      name: 'aqim-auth',
      storage: createJSONStorage(() => localStorage),
    },
  ),
);