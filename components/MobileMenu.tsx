"use client"

import { useState, useEffect } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Menu, X } from "lucide-react"
import { bowlbyOne } from "@/app/fonts"

interface MobileMenuProps {
  activeSection: string
  setActiveSection: (section: string) => void
}

export default function MobileMenu({ activeSection, setActiveSection }: MobileMenuProps) {
  const [isOpen, setIsOpen] = useState(false)
  const [initialLoad, setInitialLoad] = useState(true)

  // Efecto para ocultar el menú completo después de un breve momento
  useEffect(() => {
    const timer = setTimeout(() => {
      setInitialLoad(false)
    }, 800) // Ocultar después de 800ms

    return () => clearTimeout(timer)
  }, [])

  const toggleMenu = () => {
    setIsOpen(!isOpen)
  }

  const handleNavigation = (sectionId: string) => {
    const section = document.getElementById(sectionId)
    if (section) {
      section.scrollIntoView({ behavior: "smooth" })
      setActiveSection(sectionId)
      setIsOpen(false)
    }
  }

  // Filtrar "showcase" en dispositivos móviles
  const navItems = [
    { id: "portfolio", label: "Portfolio" },
    { id: "services", label: "Services" },
    { id: "about", label: "About" },
    { id: "contact", label: "Contact" },
  ]

  return (
    <div className="md:hidden">
      {/* Mostrar menú completo solo durante la carga inicial */}
      <AnimatePresence>
        {initialLoad && (
          <motion.div initial={{ opacity: 1 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="flex gap-4">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => handleNavigation(item.id)}
                className={`text-sm ${
                  activeSection === item.id ? "text-cta" : "text-dark/70"
                } hover:text-cta transition-colors`}
              >
                {item.label}
              </button>
            ))}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Botón de hamburguesa que aparece después de la carga inicial */}
      <AnimatePresence>
        {!initialLoad && (
          <motion.button
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            className="p-2 rounded-md hover:bg-black/5 transition-colors"
            onClick={toggleMenu}
            aria-label="Toggle menu"
          >
            <Menu size={24} className="text-dark" />
          </motion.button>
        )}
      </AnimatePresence>

      {/* Menú desplegable */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed inset-0 bg-header z-50 flex flex-col"
          >
            <div className="flex justify-between items-center p-6 border-b border-black/10">
              <h2 className={`${bowlbyOne.className} text-xl text-dark`}>Menu</h2>
              <button
                onClick={toggleMenu}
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
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
