"use client"

import { useEffect, useState } from "react"

export default function Loader() {
  const [hidden, setHidden] = useState(false)

  useEffect(() => {
    const timer = setTimeout(() => {
      setHidden(true)
    }, 1000)

    return () => clearTimeout(timer)
  }, [])

  return (
    <div
      className={`fixed inset-0 bg-[#1e3c72] flex justify-center items-center z-[9999] transition-opacity duration-500 ${
        hidden ? "opacity-0 pointer-events-none" : "opacity-100"
      }`}
    >
      <div className="w-[50px] h-[50px] border-[3px] border-white/30 border-t-[#ffd93d] rounded-full animate-spin" />
    </div>
  )
}
