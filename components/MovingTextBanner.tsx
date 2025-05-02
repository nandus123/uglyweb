"use client"

import { useState, useRef, useEffect } from "react"
import { motion } from "framer-motion"
import { bowlbyOne } from "@/app/fonts"

interface MovingTextBannerProps {
  text: string
  speed?: number
  backgroundColor?: string
  textColor?: string
}

export default function MovingTextBanner({
  text = "UGLYCONTENTSERVICES",
  speed = 40, // Velocidad del desplazamiento (menor = más rápido)
  backgroundColor = "#000000",
  textColor = "#FFFFFF", // Cambiado a blanco hueso
}: MovingTextBannerProps) {
  const containerRef = useRef<HTMLDivElement>(null)
  const textRef = useRef<HTMLDivElement>(null)
  const [repeatedText, setRepeatedText] = useState(text.repeat(10)) // Inicialmente repetimos el texto 10 veces

  // Calcular cuántas veces necesitamos repetir el texto para llenar el contenedor
  useEffect(() => {
    if (!containerRef.current || !textRef.current) return

    const calculateRepeats = () => {
      const containerWidth = containerRef.current?.offsetWidth || 0
      const textWidth = textRef.current?.offsetWidth || 0

      if (textWidth === 0) return

      // Calculamos cuántas repeticiones necesitamos para llenar el contenedor al menos 2 veces
      // (para asegurar que siempre haya texto visible durante la animación)
      const repeatsNeeded = Math.ceil((containerWidth * 2) / (textWidth / 10)) + 5
      setRepeatedText(text.repeat(repeatsNeeded))
    }

    calculateRepeats()
    window.addEventListener("resize", calculateRepeats)

    return () => {
      window.removeEventListener("resize", calculateRepeats)
    }
  }, [text])

  return (
    <div ref={containerRef} className="w-full overflow-hidden" style={{ backgroundColor }}>
      <motion.div
        ref={textRef}
        animate={{ x: ["0%", "-50%"] }}
        transition={{
          x: {
            repeat: Number.POSITIVE_INFINITY,
            repeatType: "loop",
            duration: speed,
            ease: "linear",
          },
        }}
        className="flex whitespace-nowrap"
      >
        <span
          className={`${bowlbyOne.className} text-4xl md:text-5xl lg:text-6xl tracking-wider`}
          style={{ color: textColor }}
        >
          {repeatedText}
        </span>
      </motion.div>
    </div>
  )
}
