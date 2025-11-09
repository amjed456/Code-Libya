"use client"

import { useEffect, useRef, useState, useMemo } from "react"
import { useTranslation } from "@/contexts/translation-context"

export default function Stats() {
  const { t } = useTranslation()
  const ref = useRef<HTMLDivElement>(null)
  const [hasAnimated, setHasAnimated] = useState(false)
  
  const statsData = useMemo(() => [
    { number: 150, label: t("stats.projectsCompleted") },
    { number: 98, label: t("stats.clientSatisfaction") },
    { number: 50, label: t("stats.businessPartners") },
    { number: 24, label: t("stats.supportHours") },
  ], [t])
  
  const [counts, setCounts] = useState(statsData.map(() => 0))

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && !hasAnimated) {
            setHasAnimated(true)
            // Animate counters
            statsData.forEach((stat, index) => {
              const increment = stat.number / 100
              let current = 0

              const timer = setInterval(() => {
                current += increment
                if (current >= stat.number) {
                  setCounts((prev) => {
                    const newCounts = [...prev]
                    newCounts[index] = stat.number
                    return newCounts
                  })
                  clearInterval(timer)
                } else {
                  setCounts((prev) => {
                    const newCounts = [...prev]
                    newCounts[index] = Math.floor(current)
                    return newCounts
                  })
                }
              }, 20)
            })
          }
        })
      },
      { threshold: 0.5 },
    )

    if (ref.current) {
      observer.observe(ref.current)
    }

    return () => observer.disconnect()
  }, [hasAnimated, statsData])

  return (
    <section ref={ref} className="py-20 bg-[#1e3c72] text-white">
      <div className="container mx-auto px-5">
        <div className="grid grid-cols-[repeat(auto-fit,minmax(200px,1fr))] gap-8 text-center">
          {statsData.map((stat, index) => (
            <div key={index} className="p-8">
              <span className="text-5xl font-black text-[#ffd93d] block mb-2">{counts[index]}</span>
              <span className="text-lg opacity-90">{stat.label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
