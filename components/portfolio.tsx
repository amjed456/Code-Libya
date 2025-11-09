"use client"

import { useEffect, useRef } from "react"
import { useTranslation } from "@/contexts/translation-context"

export default function Portfolio() {
  const { t } = useTranslation()
  const ref = useRef<HTMLDivElement>(null)

  const corporateTags = t("portfolio.corporate.tags") as string[]
  const creativeTags = t("portfolio.creative.tags") as string[]
  const ecommerceTags = t("portfolio.ecommerce.tags") as string[]

  const projects = [
    {
      title: t("portfolio.corporate.title"),
      description: t("portfolio.corporate.description"),
      tags: corporateTags,
      image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&h=500&fit=crop",
    },
    {
      title: t("portfolio.creative.title"),
      description: t("portfolio.creative.description"),
      tags: creativeTags,
      image: "https://images.unsplash.com/photo-1467232004584-a241de8bcf5d?w=800&h=500&fit=crop",
    },
    {
      title: t("portfolio.ecommerce.title"),
      description: t("portfolio.ecommerce.description"),
      tags: ecommerceTags,
      image: "https://images.unsplash.com/photo-1661956602116-aa6865609028?w=800&h=500&fit=crop",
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
    <section ref={ref} className="py-20 bg-gradient-to-br from-gray-100 to-gray-300">
      <div className="container mx-auto px-5">
        <h2 className="fade-in opacity-0 translate-y-[30px] transition-all duration-[800ms] font-['Playfair_Display'] text-[clamp(2.5rem,5vw,4rem)] text-center mb-12 text-[#1e3c72] relative after:content-[''] after:absolute after:bottom-[-10px] after:left-1/2 after:translate-x-[-50%] after:w-[100px] after:h-1 after:bg-gradient-to-r after:from-[#ff6b6b] after:to-[#ffd93d] after:rounded-sm">
          {t("portfolio.title")}
        </h2>
        <div className="grid grid-cols-[repeat(auto-fit,minmax(300px,1fr))] gap-8 mt-12">
          {projects.map((project, index) => (
            <div
              key={index}
              className="fade-in opacity-0 translate-y-[30px] transition-all duration-[800ms] bg-white rounded-[15px] overflow-hidden shadow-[0_10px_30px_rgba(0,0,0,0.1)] hover:translate-y-[-5px] hover:shadow-[0_20px_40px_rgba(0,0,0,0.15)] relative"
            >
              <div className="w-full h-[200px] bg-gradient-to-br from-[#667eea] to-[#764ba2] flex items-center justify-center text-white text-xl relative overflow-hidden">
                <img
                  src={project.image || "/placeholder.svg"}
                  alt={project.title}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="p-6">
                <h3 className="text-xl font-bold mb-2 text-[#1e3c72]">{project.title}</h3>
                <p className="text-gray-600 leading-relaxed mb-4">{project.description}</p>
                <div className="flex flex-wrap gap-2">
                  {project.tags.map((tag, i) => (
                    <span
                      key={i}
                      className="bg-gradient-to-r from-[#ff6b6b] to-[#ffd93d] text-white px-3 py-1 rounded-full text-sm font-medium"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
