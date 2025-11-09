"use client"

import { useEffect, useRef } from "react"
import { useTranslation } from "@/contexts/translation-context"

export default function Services() {
  const { t } = useTranslation()
  const ref = useRef<HTMLDivElement>(null)

  const customDesignFeatures = t("services.customDesign.features") as string[]
  const webDevFeatures = t("services.webDevelopment.features") as string[]
  const ecommerceFeatures = t("services.ecommerce.features") as string[]

  const services = [
    {
      icon: "💻",
      title: t("services.customDesign.title"),
      description: t("services.customDesign.description"),
      features: customDesignFeatures,
    },
    {
      icon: "⚙️",
      title: t("services.webDevelopment.title"),
      description: t("services.webDevelopment.description"),
      features: webDevFeatures,
    },
    {
      icon: "🛒",
      title: t("services.ecommerce.title"),
      description: t("services.ecommerce.description"),
      features: ecommerceFeatures,
    },
  ]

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
    <section ref={ref} className="py-20 bg-white relative">
      <div className="container mx-auto px-5">
        <h2 className="fade-in opacity-0 translate-y-[30px] transition-all duration-[800ms] font-['Playfair_Display'] text-[clamp(2.5rem,5vw,4rem)] text-center mb-12 text-[#1e3c72] relative after:content-[''] after:absolute after:bottom-[-10px] after:left-1/2 after:translate-x-[-50%] after:w-[100px] after:h-1 after:bg-gradient-to-r after:from-[#ff6b6b] after:to-[#ffd93d] after:rounded-sm">
          {t("services.title")}
        </h2>
        <div className="grid grid-cols-[repeat(auto-fit,minmax(300px,1fr))] gap-8 mt-16">
          {services.map((service, index) => (
            <div
              key={index}
              className="fade-in opacity-0 translate-y-[30px] transition-all duration-[800ms] bg-white rounded-[20px] p-8 shadow-[0_10px_30px_rgba(0,0,0,0.1)] hover:translate-y-[-10px] hover:shadow-[0_20px_40px_rgba(0,0,0,0.15)] relative overflow-hidden border border-gray-100 before:content-[''] before:absolute before:top-0 before:left-0 before:right-0 before:h-[5px] before:bg-gradient-to-r before:from-[#ff6b6b] before:via-[#ffd93d] before:to-[#6bcf7f]"
            >
              <span className="text-5xl block mb-6">{service.icon}</span>
              <h3 className="text-2xl font-bold mb-4 text-[#1e3c72]">{service.title}</h3>
              <p className="text-gray-600 leading-relaxed mb-6">{service.description}</p>
              <ul className="list-none">
                {service.features.map((feature, i) => (
                  <li
                    key={i}
                    className="py-2 text-gray-700 relative pl-6 before:content-['✓'] before:absolute before:left-0 before:text-[#6bcf7f] before:font-bold"
                  >
                    {feature}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
