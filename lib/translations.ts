import arTranslations from "@/locales/ar.json"
import enTranslations from "@/locales/en.json"

export type Locale = "ar" | "en"

export const translations = {
  ar: arTranslations,
  en: enTranslations,
}

export function getTranslation(locale: Locale, key: string): any {
  const keys = key.split(".")
  let value: any = translations[locale]

  for (const k of keys) {
    value = value?.[k]
  }

  return value || key
}

