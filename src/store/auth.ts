import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { User } from '@/types';
import { api } from '@/lib/api';

interface AuthState {
  user: User | null;
  token: string | null;
  isLoading: boolean;
  isAuthenticated: boolean;
  setUser: (user: User | null) => void;
  setToken: (token: string | null) => void;
  login: (token: string) => Promise<boolean>;
  logout: () => Promise<void>;
  checkAuth: () => Promise<void>;
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set, get) => ({
      user: null,
      token: null,
      isLoading: true,
      isAuthenticated: false,

      setUser: (user) => set({ user, isAuthenticated: !!user }),

      setToken: (token) => {
        api.setToken(token);
        set({ token });
      },

      login: async (token) => {
        console.log('[AuthStore] login called with token length:', token?.length);
        set({ isLoading: true });
        api.setToken(token);

        console.log('[AuthStore] Fetching current user...');
        const response = await api.getCurrentUser();
        console.log('[AuthStore] getCurrentUser response:', {
          success: response.success,
          hasData: !!response.data,
          error: response.error
        });

        if (response.success && response.data) {
          console.log('[AuthStore] Login successful, user:', response.data.username);
          set({
            user: response.data,
            token,
            isAuthenticated: true,
            isLoading: false,
          });
          return true;
        } else {
          console.log('[AuthStore] Login failed:', response.error);
          api.setToken(null);
          set({
            user: null,
            token: null,
            isAuthenticated: false,
            isLoading: false,
          });
          return false;
        }
      },

      logout: async () => {
        await api.logout();
        set({
          user: null,
          token: null,
          isAuthenticated: false,
        });
      },

      checkAuth: async () => {
        const { token } = get();

        if (!token) {
          set({ isLoading: false, isAuthenticated: false });
          return;
        }

        set({ isLoading: true });
        api.setToken(token);

        const response = await api.getCurrentUser();

        if (response.success && response.data) {
          set({
            user: response.data,
            isAuthenticated: true,
            isLoading: false,
          });
        } else {
          api.setToken(null);
          set({
            user: null,
            token: null,
            isAuthenticated: false,
            isLoading: false,
          });
        }
      },
    }),
    {
      name: 'auth-storage',
      partialize: (state) => ({ token: state.token }),
    }
  )
);
