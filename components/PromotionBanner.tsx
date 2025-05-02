"use client"

import type React from "react"
import { useState, useEffect } from "react"
import { X, Send, CheckCircle } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { bowlbyOne } from "@/app/fonts"
import { motion, AnimatePresence } from "framer-motion"
import Image from "next/image"

interface PromotionBannerProps {
  onClose: () => void
  isVisible: boolean
}

export default function PromotionBanner({ onClose, isVisible }: PromotionBannerProps) {
  const [email, setEmail] = useState("")
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isSubmitted, setIsSubmitted] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [isMobileView, setIsMobileView] = useState(false)

  // Detectar si es móvil para posicionar el botón de cierre
  useEffect(() => {
    const checkMobile = () => {
      setIsMobileView(window.innerWidth < 640)
    }

    checkMobile()
    window.addEventListener("resize", checkMobile)

    return () => {
      window.removeEventListener("resize", checkMobile)
    }
  }, [])

  // Cerrar automáticamente después de mostrar el agradecimiento
  useEffect(() => {
    if (isSubmitted) {
      const timer = setTimeout(() => {
        onClose()
      }, 3000)
      return () => clearTimeout(timer)
    }
  }, [isSubmitted, onClose])

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    // Validación básica de email
    if (!email || !email.includes("@") || !email.includes(".")) {
      setError("Please enter a valid email address")
      return
    }

    setError(null)
    setIsSubmitting(true)

    // Simulamos el envío del formulario
    try {
      // Aquí iría la lógica para enviar el email a tu backend
      await new Promise((resolve) => setTimeout(resolve, 1000))
      setIsSubmitted(true)
    } catch (err) {
      setError("Something went wrong. Please try again.")
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ height: 0, opacity: 0 }}
          animate={{ height: "auto", opacity: 1 }}
          exit={{ height: 0, opacity: 0 }}
          transition={{ duration: 0.5 }}
          className="bg-cta text-white overflow-hidden w-full"
          style={{ backgroundColor: "rgb(0, 114, 255)" }} // Color azul del header 2
        >
          {/* Contenedor con ancho máximo para que coincida con el header 1 */}
          <div className="px-4 py-3 sm:py-2 relative max-w-5xl mx-auto">
            {/* Botón de cierre con posición diferente para móvil y desktop */}
            <button
              onClick={onClose}
              className="absolute top-1 text-white/80 hover:text-white transition-colors z-10"
              style={{
                right: isMobileView ? "4px" : "calc(1rem + 20px)",
              }}
              aria-label="Close promotion banner"
            >
              <X size={18} />
            </button>

            <div className="flex flex-col sm:flex-row items-center justify-center sm:justify-between gap-4 w-full pr-24 sm:pr-24">
              {!isSubmitted ? (
                <>
                  <div className="flex-shrink-0 flex items-center gap-2">
                    {/* GIF animado - Ahora más grande */}
                    <div className="relative w-12 h-12 mr-2">
                      <Image
                        src="https://media2.giphy.com/media/v1.Y2lkPTc5MGI3NjExazVnMWM1MXN6cXJjZzl2Nm5qcXIxaWQzNW84dHNoZG41aTE3bGJ0eSZlcD12MV9pbnRlcm5hbF9naWZfYnlfaWQmY3Q9Zw/cegWQ66TiGYDK/giphy.gif"
                        alt="Discount animation"
                        width={48}
                        height={48}
                        className="object-contain"
                      />
                    </div>
                    <span className={`${bowlbyOne.className} text-xs md:text-sm`}>GET 20% OFF YOUR FIRST PROJECT</span>
                  </div>

                  <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-2 w-full max-w-md">
                    <div className="flex-grow relative">
                      <Input
                        type="email"
                        placeholder="Enter your email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="bg-white/20 border-white/30 text-white placeholder:text-white/60 h-8 pr-4"
                      />
                      {error && <p className="absolute text-xs text-white/90 mt-1">{error}</p>}
                    </div>
                    <Button
                      type="submit"
                      className="bg-hover text-black hover:bg-white h-8 px-3"
                      disabled={isSubmitting}
                    >
                      {isSubmitting ? (
                        <span className="flex items-center gap-1">
                          <div className="w-3 h-3 border-2 border-black border-t-transparent rounded-full animate-spin"></div>
                          <span className="sr-only sm:not-sr-only sm:inline">Sending...</span>
                        </span>
                      ) : (
                        <span className="flex items-center gap-1">
                          <Send size={14} /> <span className="sr-only sm:not-sr-only sm:inline">Subscribe</span>
                        </span>
                      )}
                    </Button>
                  </form>
                </>
              ) : (
                <div className="flex items-center justify-center w-full py-1">
                  <div className="flex items-center gap-2">
                    <CheckCircle size={16} className="text-white" />
                    <span className="text-sm">Thank you! Your discount code has been sent to your email.</span>
                  </div>
                </div>
              )}
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
