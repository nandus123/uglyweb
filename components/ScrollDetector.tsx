"use client"

import { useEffect, useState, useRef } from "react"

interface ScrollDetectorProps {
  onScroll?: (scrolled: boolean) => void
  threshold?: number
  sections?: string[]
  activeSection?: string
  setActiveSection?: (section: string) => void
}

export default function ScrollDetector({
  onScroll,
  threshold = 100,
  sections = [],
  activeSection = "",
  setActiveSection = () => {},
}: ScrollDetectorProps) {
  const [isScrolling, setIsScrolling] = useState(false)
  const scrollTimeout = useRef<NodeJS.Timeout | null>(null)
  const scrollLocked = useRef<boolean>(false)
  const lastScrollTime = useRef<number>(0)

  // Configuración simplificada
  const SCROLL_LOCK_DURATION = 800 // ms

  useEffect(() => {
    // Función para detectar scroll general
    const handleGeneralScroll = () => {
      if (onScroll) {
        onScroll(window.scrollY > threshold)
      }
    }

    // Función simplificada para determinar qué sección está visible
    const handleSectionScroll = () => {
      // Si estamos bloqueados o no hay secciones, no hacer nada
      if (scrollLocked.current || !sections || sections.length === 0) return

      // Evitar procesamiento excesivo de eventos de scroll
      const now = Date.now()
      if (now - lastScrollTime.current < 50) return
      lastScrollTime.current = now

      // Si ya estamos en proceso de scroll, no hacer nada más
      if (isScrolling) return

      setIsScrolling(true)

      // Determinar qué sección está más visible actualmente
      const viewportHeight = window.innerHeight
      let maxVisibleSection = activeSection
      let maxVisibleRatio = 0

      sections.forEach((sectionId) => {
        const sectionElement = document.getElementById(sectionId)
        if (!sectionElement) return

        const rect = sectionElement.getBoundingClientRect()

        // Calcular qué porcentaje de la sección está visible en el viewport
        const visibleHeight = Math.min(rect.bottom, viewportHeight) - Math.max(rect.top, 0)
        const sectionHeight = rect.height
        const visibleRatio = visibleHeight / sectionHeight

        // Si esta sección es más visible que la anterior máxima, actualizar
        if (visibleRatio > maxVisibleRatio && visibleRatio > 0.3) {
          maxVisibleRatio = visibleRatio
          maxVisibleSection = sectionId
        }
      })

      // Si encontramos una sección diferente que es más visible, actualizar la sección activa
      if (maxVisibleSection !== activeSection && setActiveSection) {
        console.log(
          `ScrollDetector: Detected section ${maxVisibleSection} is most visible (${maxVisibleRatio.toFixed(2)})`,
        )
        setActiveSection(maxVisibleSection)
      }

      // Limpiar cualquier timeout existente
      if (scrollTimeout.current) {
        clearTimeout(scrollTimeout.current)
      }

      // Establecer un timeout para permitir más eventos de scroll
      scrollTimeout.current = setTimeout(() => {
        setIsScrolling(false)
      }, 200)
    }

    // Función para manejar el scroll manual a una sección
    const handleManualScroll = (e: WheelEvent) => {
      // Si estamos bloqueados o no hay secciones, no hacer nada
      if (scrollLocked.current || !sections || sections.length === 0 || !activeSection || !setActiveSection) return

      const deltaY = e.deltaY
      const direction = Math.sign(deltaY)

      // Solo procesar scrolls significativos
      if (Math.abs(deltaY) < 50) return

      // Detectar scroll rápido para cambiar de sección
      const now = Date.now()
      if (now - lastScrollTime.current < 300 && Math.abs(deltaY) > 50) {
        e.preventDefault()

        const currentIndex = sections.indexOf(activeSection)
        let nextIndex = currentIndex

        if (direction > 0 && currentIndex < sections.length - 1) {
          // Scroll hacia abajo, ir a la siguiente sección
          nextIndex = currentIndex + 1
        } else if (direction < 0 && currentIndex > 0) {
          // Scroll hacia arriba, ir a la sección anterior
          nextIndex = currentIndex - 1
        }

        if (nextIndex !== currentIndex) {
          // Bloquear scroll durante la transición
          scrollLocked.current = true

          // Cambiar sección
          const nextSection = sections[nextIndex]
          console.log(`ScrollDetector: Changing to section ${nextSection}`)
          setActiveSection(nextSection)

          // Desplazarse a la sección
          const sectionElement = document.getElementById(nextSection)
          if (sectionElement) {
            sectionElement.scrollIntoView({ behavior: "smooth", block: "start" })
          }

          // Desbloquear después de un tiempo
          setTimeout(() => {
            scrollLocked.current = false
          }, SCROLL_LOCK_DURATION)
        }
      }

      lastScrollTime.current = now
    }

    // Determinar qué función de manejo de scroll usar
    const handleScroll = sections && sections.length > 0 ? handleSectionScroll : handleGeneralScroll

    // Agregar el detector de scroll
    window.addEventListener("scroll", handleScroll, { passive: true })

    // Solo añadir el manejador de wheel si tenemos secciones
    if (sections && sections.length > 0) {
      window.addEventListener("wheel", handleManualScroll, { passive: false })
    }

    // Ejecutar una vez al montar para establecer el estado inicial
    handleScroll()

    // Limpiar al desmontar
    return () => {
      window.removeEventListener("scroll", handleScroll)
      if (sections && sections.length > 0) {
        window.removeEventListener("wheel", handleManualScroll)
      }
      if (scrollTimeout.current) {
        clearTimeout(scrollTimeout.current)
      }
    }
  }, [onScroll, threshold, sections, activeSection, setActiveSection, isScrolling])

  // Este componente no renderiza nada visible
  return null
}
