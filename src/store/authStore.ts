import { create } from 'zustand';
import {
  persist,
  createJSONStorage,
} from 'zustand/middleware';

import type {
  User,
  LoginCredentials,
} from '../types/auth';

import { authService } from '../services/authService';

interface AuthState {
  user: User | null;
  token: string | null;
  isLoading: boolean;
  error: string | null;

  login: (credentials: LoginCredentials) => Promise<boolean>;
  logout: () => void;
  clearError: () => void;
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set, get) => ({
      user: null,
      token: null,
      isLoading: false,
      error: null,

      login: async (credentials) => {
        if (get().isLoading) {
          return false;
        }

        set({
          isLoading: true,
          error: null,
        });

        try {
          const response =
            await authService.login(credentials);

          set({
            user: response.user,
            token: response.token,
            isLoading: false,
          });

          return true;
        } catch (error) {
          set({
            user: null,
            token: null,
            isLoading: false,
            error:
              error instanceof Error
                ? error.message
                : 'Login failed.',
          });

          return false;
        }
      },

      logout: () => {
        set({
          user: null,
          token: null,
          error: null,
          isLoading: false,
        });
      },

      clearError: () => {
        set({ error: null });
      },
    }),
    {
      name: 'taskflow-auth-storage',

      storage: createJSONStorage(
        () => sessionStorage
      ),

      partialize: (state) => ({
        user: state.user,
        token: state.token,
      }),
    }
  )
);