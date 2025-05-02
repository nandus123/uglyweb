"use client"

import { useState, useEffect } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { bowlbyOne } from "@/app/fonts"
import Image from "next/image"
import { usePathname } from "next/navigation"
import ClientZone from "./ClientZone"
import { Menu, X } from "lucide-react"
import VendorNavItem from "./VendorNavItem"

interface AnimatedHeaderProps {
  activeSection: string
  setActiveSection: (section: string) => void
  isMobile?: boolean
  showBanner: boolean
  isMobileMenuOpen: boolean
  setIsMobileMenuOpen: (isOpen: boolean) => void
}

export default function AnimatedHeader({
  activeSection,
  setActiveSection,
  isMobile = false,
  showBanner,
  isMobileMenuOpen,
  setIsMobileMenuOpen,
}: AnimatedHeaderProps) {
  const [scrolled, setScrolled] = useState(false)
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 })
  const pathname = usePathname()

  // Efecto para detectar scroll
  useEffect(() => {
    const handleScroll = () => {
      const isScrolled = window.scrollY > 20
      if (isScrolled !== scrolled) {
        setScrolled(isScrolled)
      }
    }

    // Efecto para seguir el cursor
    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({ x: e.clientX, y: e.clientY })
    }

    window.addEventListener("scroll", handleScroll)
    window.addEventListener("mousemove", handleMouseMove)

    return () => {
      window.removeEventListener("scroll", handleScroll)
      window.removeEventListener("mousemove", handleMouseMove)
    }
  }, [scrolled])

  // Update the toggle function to use the prop setter
  const toggleMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen)
  }

  // In the handleNavigation function:
  const handleNavigation = (sectionId: string) => {
    console.log(`AnimatedHeader: Navigating to section ${sectionId}`)

    // Implementar scroll suave directamente aquí
    try {
      const sectionElement = document.getElementById(sectionId)
      if (sectionElement) {
        sectionElement.scrollIntoView({ behavior: "smooth", block: "start" })
      }
    } catch (e) {
      console.error("Error in AnimatedHeader scroll:", e)
    }

    setActiveSection(sectionId)
    setIsMobileMenuOpen(false)
  }

  // Variantes para animaciones
  const logoVariants = {
    hidden: { opacity: 0, y: -20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
  }

  const menuButtonVariants = {
    hidden: { opacity: 0, scale: 0.8 },
    visible: { opacity: 1, scale: 1, transition: { delay: 0.3, duration: 0.3 } },
  }

  const decorVariants = {
    initial: { opacity: 0.7, scale: 1 },
    hover: { opacity: 1, scale: 1.05, transition: { duration: 0.3 } },
  }

  // Calcular posición de los elementos decorativos basados en el movimiento del ratón
  const calcMovement = (factor = 0.02) => {
    const centerX = typeof window !== "undefined" ? window.innerWidth / 2 : 0
    const centerY = typeof window !== "undefined" ? window.innerHeight / 2 : 0

    const moveX = (mousePosition.x - centerX) * factor
    const moveY = (mousePosition.y - centerY) * factor

    return { x: moveX, y: moveY }
  }

  // ===== ÁREA DE NAVEGACIÓN - LINKS MODIFICABLES =====
  // Filtrar los items de navegación para móvil (eliminar "showcase")
  const navItems = [
    { id: "showcase", label: "Showcase" },
    { id: "services", label: "Services" },
    { id: "about", label: "About" },
    { id: "contact", label: "Contact" },
  ]
  // ===== FIN DE ÁREA DE NAVEGACIÓN =====

  // Filtrar los items de navegación para móvil (eliminar "showcase")
  const filteredNavItems = isMobile ? navItems.filter((item) => item.id !== "showcase") : navItems
  // ===== FIN DE ÁREA DE NAVEGACIÓN =====

  return (
    <motion.nav
      initial="hidden"
      animate="visible"
      className={`w-full z-40 transition-all duration-300 ${scrolled ? "py-1 bg-header shadow-md" : "py-1 bg-header"}`}
      style={{
        backgroundColor: "rgb(229, 255, 82)", // Color amarillo del header 1
        width: "100%",
      }}
      data-header-component="true"
    >
      {/* Contenedor principal - Ahora con el mismo ancho máximo que el banner */}
      <div className="px-4 max-w-5xl mx-auto py-0.5">
        <div className="flex justify-between items-center">
          {/* Logo con animación - SIEMPRE VISIBLE */}
          <motion.div className="flex items-center gap-3 relative" variants={logoVariants}>
            <div className="w-12 h-12 relative">
              <Image
                src="/images/logo_ugly_isotipo.png"
                alt="Ugly Logo"
                fill
                className="object-contain filter invert" // Añadido filter invert para que coincida con el color del texto
              />
            </div>

            {/* Logo texto simple sin efectos */}
            <span className={`${bowlbyOne.className} text-2xl text-dark`}>Ugly</span>

            {/* Elemento decorativo que sigue al cursor */}
            <motion.div
              className="absolute -z-10 w-32 h-32 rounded-full bg-gradient-to-r from-accent/10 to-hover/10 blur-xl"
              animate={{
                x: calcMovement(0.05).x,
                y: calcMovement(0.05).y,
              }}
              transition={{ type: "spring", stiffness: 50, damping: 20 }}
            />
          </motion.div>

          {/* Área de navegación y botones */}
          <div className="flex items-center">
            {/* Botón de hamburguesa */}
            <motion.button
              variants={menuButtonVariants}
              initial="hidden"
              animate="visible"
              className="p-2 rounded-md hover:bg-black/5 transition-colors relative z-50"
              onClick={toggleMenu}
              aria-label={isMobileMenuOpen ? "Close menu" : "Open menu"}
            >
              {isMobileMenuOpen ? <X size={24} className="text-dark" /> : <Menu size={24} className="text-dark" />}
            </motion.button>
          </div>
        </div>
      </div>

      {/* Menú desplegable */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, x: "100%" }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: "100%" }}
            transition={{ type: "spring", stiffness: 300, damping: 30 }}
            className="fixed inset-y-0 right-0 w-full sm:w-80 bg-header z-[51] shadow-lg flex flex-col"
          >
            <div className="flex justify-between items-center p-6 border-b border-black/10">
              <h2 className={`${bowlbyOne.className} text-xl text-dark`}>Menu</h2>
              <button
                onClick={() => setIsMobileMenuOpen(false)}
                className="p-2 rounded-full hover:bg-black/5 transition-colors"
                aria-label="Close menu"
              >
                <X size={24} className="text-dark" />
              </button>
            </div>

            <div className="flex flex-col p-6 gap-6">
              {navItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => handleNavigation(item.id)}
                  className={`text-xl ${
                    activeSection === item.id ? "text-cta font-medium" : "text-dark"
                  } hover:text-cta transition-colors text-left`}
                >
                  {item.label}
                </button>
              ))}

              {/* Añadir el ítem de Vendors en el menú móvil */}
              <VendorNavItem />

              {/* Client Zone en el menú */}
              <div className="mt-4 pt-4 border-t border-black/10">
                <ClientZone />
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Elementos decorativos que siguen al cursor */}
      <motion.div
        className="absolute top-0 right-0 w-40 h-40 rounded-full bg-accent/5 blur-3xl -z-10"
        animate={{
          x: calcMovement(-0.03).x,
          y: calcMovement(-0.03).y,
        }}
        transition={{ type: "spring", stiffness: 40, damping: 30 }}
      />

      <motion.div
        className="absolute bottom-0 left-1/4 w-24 h-24 rounded-full bg-hover/5 blur-2xl -z-10"
        animate={{
          x: calcMovement(0.02).x,
          y: calcMovement(0.02).y,
        }}
        transition={{ type: "spring", stiffness: 60, damping: 25 }}
      />

      {/* Línea decorativa que aparece al hacer scroll */}
      <motion.div
        className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-accent/30 to-transparent"
        initial={{ scaleX: 0, opacity: 0 }}
        animate={{
          scaleX: scrolled ? 1 : 0,
          opacity: scrolled ? 1 : 0,
        }}
        transition={{ duration: 0.6 }}
      />
    </motion.nav>
  )
}
