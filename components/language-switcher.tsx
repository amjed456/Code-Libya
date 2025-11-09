"use client"

import { useTranslation } from "@/contexts/translation-context"

export default function LanguageSwitcher() {
  const { locale, setLocale } = useTranslation()

  return (
    <div className={`fixed top-6 z-50 flex gap-2 ${locale === "ar" ? "right-6" : "left-6"}`}>
      <button
        onClick={() => setLocale("ar")}
        className={`px-4 py-2 rounded-full font-semibold text-sm transition-all duration-300 ${
          locale === "ar"
            ? "bg-gradient-to-r from-[#ff6b6b] to-[#ff8e8e] text-white shadow-lg"
            : "bg-white/90 text-[#1e3c72] hover:bg-white"
        }`}
      >
        العربية
      </button>
      <button
        onClick={() => setLocale("en")}
        className={`px-4 py-2 rounded-full font-semibold text-sm transition-all duration-300 ${
          locale === "en"
            ? "bg-gradient-to-r from-[#ff6b6b] to-[#ff8e8e] text-white shadow-lg"
            : "bg-white/90 text-[#1e3c72] hover:bg-white"
        }`}
      >
        English
      </button>
    </div>
  )
}

