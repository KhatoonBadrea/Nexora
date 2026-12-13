
import { create } from "zustand";
import { persist } from "zustand/middleware";

const applyLanguage = (language) => {
  if (typeof document === "undefined") return;

  document.documentElement.lang = language;
  document.documentElement.dir =
    language === "ar" ? "rtl" : "ltr";
};

export const useLanguageStore = create(
  persist(
    (set) => ({
      language: "ar",

      setLanguage: (language) => {
        applyLanguage(language);
        set({ language });
      },

      toggleLanguage: () => {
        set((state) => {
          const newLanguage =
            state.language === "ar" ? "en" : "ar";

          applyLanguage(newLanguage);

          return { language: newLanguage };
        });
      },
    }),
    {
      name: "nexora-language",
      partialize: (state) => ({
        language: state.language,
      }),
      onRehydrateStorage: () => (state) => {
        if (state) {
          applyLanguage(state.language);
        }
      },
    }
  )
);
