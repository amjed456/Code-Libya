"use client"

import { useEffect, useRef } from "react"
import { useTranslation } from "@/contexts/translation-context"

export default function Contact() {
  const { t } = useTranslation()
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible")
          }
        })
      },
      { threshold: 0.1, rootMargin: "0px 0px -50px 0px" },
    )

    if (ref.current) {
      const elements = ref.current.querySelectorAll(".fade-in")
      elements.forEach((el) => observer.observe(el))
    }

    return () => observer.disconnect()
  }, [])

  return (
    <section ref={ref} id="contact" className="py-20 bg-white">
      <div className="container mx-auto px-5">
        <div className="fade-in opacity-0 translate-y-[30px] transition-all duration-[800ms] text-center max-w-[600px] mx-auto">
          <h2 className="font-['Playfair_Display'] text-[2.5rem] mb-4 text-[#1e3c72]">{t("contact.title")}</h2>
          <p className="text-xl text-gray-600 mb-8 leading-relaxed">
            {t("contact.description")}
          </p>
          <div className="flex justify-center gap-8 flex-wrap mb-12">
            <div className="flex items-center gap-2 text-[#1e3c72] font-medium">
              <span className="text-[#ff6b6b] text-xl">📞</span>
              <span>{t("contact.phone")}</span>
            </div>
            <div className="flex items-center gap-2 text-[#1e3c72] font-medium">
              <span className="text-[#ff6b6b] text-xl">✉️</span>
              <span>{t("contact.email")}</span>
            </div>
            <div className="flex items-center gap-2 text-[#1e3c72] font-medium">
              <span className="text-[#ff6b6b] text-xl">📍</span>
              <span>{t("contact.location")}</span>
            </div>
          </div>
          <a
            href="#"
            className="inline-block bg-gradient-to-r from-[#ff6b6b] to-[#ff8e8e] text-white px-10 py-4 rounded-full no-underline font-semibold text-lg transition-all duration-300 shadow-[0_10px_30px_rgba(255,107,107,0.3)] hover:translate-y-[-3px] hover:shadow-[0_15px_40px_rgba(255,107,107,0.4)] relative overflow-hidden group"
          >
            <span className="relative z-10">{t("contact.cta")}</span>
            <span className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-500" />
          </a>
        </div>
      </div>
    </section>
  )
}
