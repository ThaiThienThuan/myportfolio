"use client"

import { create } from "zustand"
import { persist } from "zustand/middleware"

type Language = "VI" | "EN"

interface LanguageState {
  language: Language
  setLanguage: (lang: Language) => void
}

export const useLanguage = create<LanguageState>()(
  persist(
    (set) => ({
      language: "VI",
      setLanguage: (language) => set({ language }),
    }),
    {
      name: "language-storage",
    },
  ),
)
