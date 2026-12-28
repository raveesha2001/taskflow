import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { Theme } from '../types/theme';

interface ThemeState {
  theme: Theme;
  setTheme: (theme: Theme) => void;
}

// Store and persist the selected theme
export const useThemeStore = create<ThemeState>()(
  persist(
    (set) => ({
      theme: 'light',

      setTheme: (theme) => {
        set({ theme });
      },
    }),
    {
      name: 'taskflow-theme-storage',
    },
  ),
);