import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import AsyncStorage from '@react-native-async-storage/async-storage';

interface DarkModeState {
  isDark: boolean;
  toggleDarkMode: () => void;
}

export const useDarkMode = create<DarkModeState>()(
  persist(
    (set) => ({
      isDark: false,
      toggleDarkMode: () => set((state) => ({ isDark: !state.isDark })),
    }),
    {
      name: 'dark-mode-storage',
      storage: createJSONStorage(() => AsyncStorage),
    }
  )
);
