"use client"

import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react"
import { en, ur, type MessageKey } from "./messages"
import { LOCALE_COOKIE, type Locale } from "./config"

export type { Locale }

type I18nValue = {
  locale: Locale
  dir: "ltr" | "rtl"
  setLocale: (locale: Locale) => void
  t: (key: MessageKey, vars?: Record<string, string | number>) => string
}

const I18nContext = createContext<I18nValue | null>(null)

export function LanguageProvider({
  initialLocale = "en",
  children,
}: {
  initialLocale?: Locale
  children: React.ReactNode
}) {
  const [locale, setLocaleState] = useState<Locale>(initialLocale)

  useEffect(() => {
    const html = document.documentElement
    html.lang = locale
    html.dir = locale === "ur" ? "rtl" : "ltr"
  }, [locale])

  const setLocale = useCallback((next: Locale) => {
    setLocaleState(next)
    const isLocalhost = ["localhost", "127.0.0.1"].includes(window.location.hostname)
    const attributes = isLocalhost ? "samesite=lax" : "samesite=none; secure"
    document.cookie = `${LOCALE_COOKIE}=${next}; path=/; max-age=${60 * 60 * 24 * 365}; ${attributes}`
  }, [])

  const t = useCallback(
    (key: MessageKey, vars?: Record<string, string | number>) => {
      const table = locale === "ur" ? ur : en
      let text: string = table[key] ?? en[key] ?? key
      if (vars) {
        for (const [name, value] of Object.entries(vars)) {
          text = text.replaceAll(`{${name}}`, String(value))
        }
      }
      return text
    },
    [locale],
  )

  const value = useMemo<I18nValue>(
    () => ({ locale, dir: locale === "ur" ? "rtl" : "ltr", setLocale, t }),
    [locale, setLocale, t],
  )

  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>
}

export function useI18n() {
  const context = useContext(I18nContext)
  if (!context) throw new Error("useI18n must be used inside LanguageProvider")
  return context
}
