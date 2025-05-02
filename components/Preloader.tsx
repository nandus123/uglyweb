"use client"

import { useEffect, useState } from "react"
import Image from "next/image"
import { bowlbyOne } from "@/app/fonts"
import { motion } from "framer-motion"

export default function Preloader() {
  const [loadingState, setLoadingState] = useState<"fullscreen" | "minimized" | "completed">("fullscreen")

  useEffect(() => {
    // Primero mostramos el preloader a pantalla completa
    const initialTimer = setTimeout(() => {
      setLoadingState("minimized")

      // Luego permitimos que el contenido se muestre mientras el preloader sigue visible
      document.body.style.overflow = "auto"

      // Después de otro tiempo, ocultamos completamente el preloader
      const completeTimer = setTimeout(() => {
        setLoadingState("completed")
      }, 2000)

      return () => {
        clearTimeout(completeTimer)
      }
    }, 2500)

    return () => clearTimeout(initialTimer)
  }, [])

  return (
    <motion.div
      initial={{ opacity: 1 }}
      animate={
        loadingState === "fullscreen"
          ? {
              opacity: 1,
              height: "100vh",
              width: "100vw",
              top: 0,
              left: 0,
              position: "fixed",
              y: 0,
            }
          : loadingState === "minimized"
            ? {
                opacity: 1,
                height: "60px",
                width: "100%",
                top: 0,
                left: 0,
                position: "fixed",
                zIndex: 40,
                backgroundColor: "white",
                boxShadow: "0 2px 10px rgba(0,0,0,0.1)",
                y: 0,
                margin: 0,
                padding: 0,
              }
            : {
                opacity: 0,
                height: 0,
                position: "fixed",
                top: 0,
                pointerEvents: "none",
              }
      }
      transition={{ duration: 0.8, ease: "easeInOut" }}
      className="flex items-center justify-center z-50 bg-white overflow-hidden m-0 p-0"
    >
      {loadingState === "fullscreen" ? (
        // Versión de pantalla completa
        <div className="flex flex-col items-center">
          {/* Logo animado */}
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{
              scale: [0.8, 1.2, 1],
              opacity: 1,
              rotate: [0, 10, -10, 0],
            }}
            transition={{
              duration: 1.5,
              repeat: 1,
              repeatType: "reverse",
            }}
            className="w-24 h-24 relative mb-4"
          >
            <Image src="/images/logo_ugly_isotipo.png" alt="Ugly Logo" fill className="object-contain filter invert" />
          </motion.div>

          {/* Texto animado */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.7 }}
            className={`${bowlbyOne.className} text-4xl text-black flex overflow-hidden`}
          >
            {/* Letras individuales con animación */}
            {"UGLY CONTENT".split("").map((letter, index) => (
              <motion.span
                key={index}
                initial={{ y: 50 }}
                animate={{ y: 0 }}
                transition={{
                  delay: 0.5 + index * 0.05,
                  duration: 0.5,
                  type: "spring",
                  stiffness: 100,
                }}
                className={letter === " " ? "mx-2" : ""}
              >
                {letter}
              </motion.span>
            ))}
          </motion.div>

          {/* Barra de progreso */}
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: "200px" }}
            transition={{ duration: 2, ease: "easeInOut" }}
            className="h-1 bg-black mt-6 rounded-full"
          />
        </div>
      ) : (
        // Versión minimizada que permanece en la web
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5 }}
          className="flex items-center justify-between w-full px-4 h-full"
        >
          <div className="flex items-center">
            <div className="w-8 h-8 relative mr-2">
              {" "}
              {/* Reducido de 10x10 a 8x8 */}
              <Image
                src="/images/logo_ugly_isotipo.png"
                alt="Ugly Logo"
                fill
                className="object-contain filter invert"
              />
            </div>
            <span className={`${bowlbyOne.className} text-lg text-black`}>UGLY CONTENT</span>{" "}
            {/* Reducido de text-xl a text-lg */}
          </div>

          {/* Indicador de "Cargado" */}
          <div className="flex items-center">
            <div className="w-2 h-2 rounded-full bg-green-500 mr-2"></div> {/* Reducido de 3x3 a 2x2 */}
            <span className="text-xs text-gray-600">Sitio cargado</span> {/* Reducido de text-sm a text-xs */}
          </div>
        </motion.div>
      )}
    </motion.div>
  )
}
