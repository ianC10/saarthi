"use client"

import type React from "react"
import { createContext, useContext, useEffect, useMemo, useState } from "react"
import { t_en, t_hi } from "@/lib/i18n"

type Lang = "en" | "hi"

type Prefs = {
  fontScale: number
  setFontScale: (v: number) => void
  highContrast: boolean
  setHighContrast: (v: boolean) => void
  language: Lang
  setLanguage: (l: Lang) => void
  t: (key: string) => string
}

const PreferencesContext = createContext<Prefs>({
  fontScale: 1,
  setFontScale: () => {},
  highContrast: false,
  setHighContrast: () => {},
  language: "en",
  setLanguage: () => {},
  t: (k) => k,
})

export function PreferencesProvider({ children }: { children: React.ReactNode }) {
  const [fontScale, setFontScale] = useState(1)
  const [highContrast, setHighContrast] = useState(false)
  const [language, setLanguage] = useState<Lang>("en")

  useEffect(() => {
    try {
      const saved = localStorage.getItem("saarthi-prefs")
      if (saved) {
        const obj = JSON.parse(saved)
        if (obj.fontScale) setFontScale(obj.fontScale)
        if (typeof obj.highContrast === "boolean") setHighContrast(obj.highContrast)
        if (obj.language) setLanguage(obj.language)
      }
    } catch {}
  }, [])

  useEffect(() => {
    try {
      localStorage.setItem("saarthi-prefs", JSON.stringify({ fontScale, highContrast, language }))
    } catch {}
  }, [fontScale, highContrast, language])

  const t = useMemo(() => {
    const dict = language === "hi" ? t_hi : t_en
    return (key: string) => dict[key] ?? key
  }, [language])

  const value: Prefs = { fontScale, setFontScale, highContrast, setHighContrast, language, setLanguage, t }
  return <PreferencesContext.Provider value={value}>{children}</PreferencesContext.Provider>
}

export function usePreferences() {
  return useContext(PreferencesContext)
}
