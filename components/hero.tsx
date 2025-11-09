"use client"

import type React from "react"
import Image from "next/image"

import { useEffect, useRef } from "react"
import { useTranslation } from "@/contexts/translation-context"

export default function Hero() {
  const { t } = useTranslation()
  const heroRef = useRef<HTMLDivElement>(null)
  const shapesRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const handleScroll = () => {
      const scrolled = window.pageYOffset
      if (heroRef.current) {
        heroRef.current.style.transform = `translateY(${scrolled * 0.5}px)`
      }
    }

    const handleMouseMove = (e: MouseEvent) => {
      if (!shapesRef.current) return
      const shapes = shapesRef.current.querySelectorAll(".floating-shape")
      const x = e.clientX / window.innerWidth
      const y = e.clientY / window.innerHeight

      shapes.forEach((shape, index) => {
        const speed = (index + 1) * 0.5
        const translateX = (x - 0.5) * speed * 100
        const translateY = (y - 0.5) * speed * 100
        ;(shape as HTMLElement).style.transform = `translate(${translateX}px, ${translateY}px)`
      })
    }

    window.addEventListener("scroll", handleScroll)
    document.addEventListener("mousemove", handleMouseMove)

    return () => {
      window.removeEventListener("scroll", handleScroll)
      document.removeEventListener("mousemove", handleMouseMove)
    }
  }, [])

  const handleScrollToContact = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault()
    const target = document.querySelector("#contact")
    if (target) {
      target.scrollIntoView({ behavior: "smooth", block: "start" })
    }
  }

  return (
    <section
      ref={heroRef}
      className="relative h-screen flex items-center justify-center bg-gradient-to-br from-[#1e3c72] to-[#2a5298] overflow-hidden"
    >
      <div className="absolute inset-0 z-[1]">
        <Image
          src="/hero-image.png"
          alt="Modern laptop with coding interface and floating 3D shapes"
          fill
          className="object-cover opacity-40"
          priority
        />
      </div>
      <div className="container mx-auto px-5 relative z-[2]">
        <div className="text-center text-white max-w-[800px] mx-auto">
          <h1 className="font-['Playfair_Display'] text-[clamp(4rem,10vw,7.5rem)] font-black mb-4 bg-gradient-to-r from-[#ff6b6b] via-[#ffd93d] to-[#6bcf7f] bg-[length:300%_300%] bg-clip-text text-transparent animate-[gradientShift_3s_ease-in-out_infinite]">
            {t("hero.title")}
          </h1>
          <p className="text-[clamp(1.5rem,4vw,2.2rem)] mb-8 opacity-90 font-light">
            {t("hero.subtitle")}
          </p>
          <p className="text-[clamp(1.2rem,2.5vw,1.5rem)] mb-12 opacity-80 leading-relaxed">
            {t("hero.description")}
          </p>
          <a
            href="#contact"
            onClick={handleScrollToContact}
            className="inline-block bg-gradient-to-r from-[#ff6b6b] to-[#ff8e8e] text-white px-10 py-4 rounded-full no-underline font-semibold text-lg transition-all duration-300 shadow-[0_10px_30px_rgba(255,107,107,0.3)] hover:translate-y-[-3px] hover:shadow-[0_15px_40px_rgba(255,107,107,0.4)] relative overflow-hidden group"
          >
            <span className="relative z-10">{t("hero.cta")}</span>
            <span className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-500" />
          </a>
        </div>
      </div>
    </section>
  )
}
