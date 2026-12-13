
import { create } from "zustand";
import { persist } from "zustand/middleware";

const applyTheme = (theme) => {
  if (typeof document === "undefined") return;

  document.documentElement.dataset.theme = theme;
};

export const useThemeStore = create(
  persist(
    (set) => ({
      theme: "light",

      setTheme: (theme) => {
        applyTheme(theme);
        set({ theme });
      },

      toggleTheme: () => {
        set((state) => {
          const newTheme =
            state.theme === "light" ? "dark" : "light";

          applyTheme(newTheme);

          return { theme: newTheme };
        });
      },
    }),
    {
      name: "nexora-theme",
      partialize: (state) => ({
        theme: state.theme,
      }),
      onRehydrateStorage: () => (state) => {
        if (state) {
          applyTheme(state.theme);
        }
      },
    }
  )
);
