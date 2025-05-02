"use client"

import { useState, useEffect, useRef, type ReactNode } from "react"
import { motion, AnimatePresence } from "framer-motion"

interface Section {
  id: string
  component: ReactNode
}

interface ScrollTransitionLayoutProps {
  sections: Section[]
  initialSectionId?: string
  onSectionChange?: (sectionId: string) => void
}

export default function ScrollTransitionLayout({
  sections,
  initialSectionId,
  onSectionChange,
}: ScrollTransitionLayoutProps) {
  const [activeSectionIndex, setActiveSectionIndex] = useState(
    initialSectionId ? sections.findIndex((section) => section.id === initialSectionId) : 0,
  )
  const [isTransitioning, setIsTransitioning] = useState(false)
  const [scrollDirection, setScrollDirection] = useState<"up" | "down">("down")
  const sectionRefs = useRef<(HTMLDivElement | null)[]>([])

  // Referencias para el seguimiento del scroll
  const lastScrollTime = useRef<number>(0)
  const scrollCount = useRef<number>(0)
  const scrollDirection1 = useRef<number>(0) // Dirección del primer scroll
  const scrollTimeout = useRef<NodeJS.Timeout | null>(null)
  const isScrollLocked = useRef<boolean>(false)

  // Configuración de sensibilidad del scroll
  const DOUBLE_SCROLL_WINDOW = 300 // Ventana de tiempo para detectar doble scroll (ms)
  const SCROLL_LOCK_DURATION = 800 // Duración del bloqueo después de un cambio (ms)

  // Detectar gestos de scroll y manejar cambio de sección
  useEffect(() => {
    const handleWheel = (e: WheelEvent) => {
      // Si estamos en transición o el scroll está bloqueado, ignorar eventos
      if (isTransitioning || isScrollLocked.current) return

      const now = Date.now()
      const deltaY = e.deltaY
      const direction = Math.sign(deltaY) // 1 para abajo, -1 para arriba

      // Detectar doble scroll (dos eventos rápidos en la misma dirección)
      if (now - lastScrollTime.current < DOUBLE_SCROLL_WINDOW) {
        // Si es un segundo scroll en la misma dirección
        if (direction === scrollDirection1.current) {
          scrollCount.current++

          // Si es el segundo scroll, activar cambio de sección
          if (scrollCount.current >= 2) {
            if (direction > 0 && activeSectionIndex < sections.length - 1) {
              setScrollDirection("down")
              changeSection(activeSectionIndex + 1)
              return
            } else if (direction < 0 && activeSectionIndex > 0) {
              setScrollDirection("up")
              changeSection(activeSectionIndex - 1)
              return
            }
          }
        } else {
          // Si cambió la dirección, reiniciar contador
          scrollCount.current = 1
          scrollDirection1.current = direction
        }
      } else {
        // Primer scroll después de un tiempo
        scrollCount.current = 1
        scrollDirection1.current = direction
      }

      lastScrollTime.current = now

      // Resetear contador después de un tiempo sin scroll
      if (scrollTimeout.current) {
        clearTimeout(scrollTimeout.current)
      }

      scrollTimeout.current = setTimeout(() => {
        scrollCount.current = 0
      }, DOUBLE_SCROLL_WINDOW)
    }

    // Usar wheel en lugar de scroll para mejor detección
    window.addEventListener("wheel", handleWheel, { passive: true })

    return () => {
      window.removeEventListener("wheel", handleWheel)
      if (scrollTimeout.current) clearTimeout(scrollTimeout.current)
    }
  }, [activeSectionIndex, isTransitioning, sections.length])

  // Cambiar a una sección específica
  const changeSection = (newIndex: number) => {
    console.log(`Attempting to change to section index: ${newIndex}`)

    if (newIndex === activeSectionIndex) {
      console.log("Already on this section, ignoring")
      return
    }

    if (newIndex < 0 || newIndex >= sections.length) {
      console.log("Invalid section index, ignoring")
      return
    }

    if (isTransitioning) {
      console.log("Currently transitioning, ignoring")
      return
    }

    console.log(`Changing to section: ${sections[newIndex].id}`)

    // Bloquear scroll durante la transición
    isScrollLocked.current = true
    setIsTransitioning(true)
    scrollCount.current = 0

    // Actualizar la sección activa
    setActiveSectionIndex(newIndex)

    // Notificar el cambio de sección
    if (onSectionChange) {
      onSectionChange(sections[newIndex].id)
    }

    // Desbloquear scroll después de la transición
    setTimeout(() => {
      setIsTransitioning(false)

      // Actualizar la URL para reflejar la sección actual
      try {
        window.history.pushState({}, "", `#${sections[newIndex].id}`)
      } catch (e) {
        console.error("Error updating URL:", e)
      }

      // Desbloquear después de un tiempo adicional para evitar activaciones accidentales
      setTimeout(() => {
        isScrollLocked.current = false
      }, 200)
    }, SCROLL_LOCK_DURATION)
  }

  // Variantes para las animaciones
  const variants = {
    enter: (direction: "up" | "down") => ({
      y: direction === "down" ? "100%" : "-100%",
      opacity: 0,
    }),
    center: {
      y: 0,
      opacity: 1,
    },
    exit: (direction: "up" | "down") => ({
      y: direction === "down" ? "-100%" : "100%",
      opacity: 0,
    }),
  }

  // Aplicar estilos consistentes a todas las secciones
  const sectionStyle = "absolute inset-0 w-full h-full overflow-auto"

  return (
    <div className="relative w-full h-screen">
      <AnimatePresence initial={false} custom={scrollDirection} mode="wait">
        <motion.div
          key={activeSectionIndex}
          custom={scrollDirection}
          variants={variants}
          initial="enter"
          animate="center"
          exit="exit"
          transition={{ duration: 0.7, ease: "easeInOut" }}
          className={sectionStyle}
          ref={(el) => (sectionRefs.current[activeSectionIndex] = el)}
        >
          {sections[activeSectionIndex].component}
        </motion.div>
      </AnimatePresence>

      {/* Indicador visual de scroll */}
      <div className="fixed left-1/2 bottom-8 transform -translate-x-1/2 z-50 bg-black/30 px-4 py-2 rounded-full text-white text-sm flex items-center gap-2 opacity-70 pointer-events-none">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="20"
          height="20"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M12 5v14"></path>
          <path d="m19 12-7 7-7-7"></path>
        </svg>
        <span>Doble scroll para cambiar de sección</span>
      </div>
    </div>
  )
}
