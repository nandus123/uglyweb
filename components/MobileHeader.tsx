"use client"

import { useState, useEffect } from "react"
import { motion, AnimatePresence } from "framer-motion"
import Image from "next/image"
import { Menu, X, Phone } from "lucide-react"
import Link from "next/link"

interface MobileHeaderProps {
  activeSection: string
  setActiveSection: (section: string) => void
}

export default function MobileHeader({ activeSection, setActiveSection }: MobileHeaderProps) {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  // Detect scroll for header styling
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 10)
    }

    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  const handleNavigation = (sectionId: string) => {
    const section = document.getElementById(sectionId)
    if (section) {
      section.scrollIntoView({ behavior: "smooth" })
      setActiveSection(sectionId)
      setIsMenuOpen(false)
    }
  }

  // Navigation items
  const navItems = [
    { id: "portfolio", label: "Portfolio" },
    { id: "services", label: "Services" },
    { id: "about", label: "About" },
    { id: "contact", label: "Contact" },
  ]

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? "py-2 bg-header shadow-md" : "py-3 bg-header"
      }`}
      style={{ backgroundColor: "rgb(229, 255, 82)" }}
    >
      <div className="px-4 max-w-5xl mx-auto">
        <div className="flex justify-between items-center">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2">
            <div className="w-8 h-8 relative">
              <Image
                src="/images/logo_ugly_isotipo.png"
                alt="Ugly Logo"
                fill
                className="object-contain filter invert"
              />
            </div>
          </Link>

          {/* Mobile menu button */}
          <div className="flex items-center gap-3">
            {/* Quick call button */}
            <a href="tel:+17868673165" className="bg-cta text-white p-2 rounded-full" aria-label="Call us">
              <Phone size={18} />
            </a>

            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="p-2 rounded-md hover:bg-black/5 transition-colors"
              aria-label={isMenuOpen ? "Close menu" : "Open menu"}
            >
              {isMenuOpen ? <X size={24} className="text-dark" /> : <Menu size={24} className="text-dark" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu overlay */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="bg-header border-t border-black/10"
          >
            <div className="px-4 py-4 max-w-5xl mx-auto">
              <nav className="flex flex-col space-y-4">
                {navItems.map((item) => (
                  <button
                    key={item.id}
                    onClick={() => handleNavigation(item.id)}
                    className={`text-left py-2 text-lg ${
                      activeSection === item.id ? "text-cta font-medium" : "text-dark"
                    }`}
                  >
                    {item.label}
                  </button>
                ))}
                <Link href="/vendor-dashboard" className="text-left py-2 text-lg text-dark">
                  Vendors
                </Link>
                <button
                  onClick={() => handleNavigation("contact")}
                  className="mt-2 bg-cta text-white hover:bg-hover hover:text-black rounded-full px-5 py-2 flex items-center justify-center gap-1 text-base font-medium transition-colors"
                >
                  Let's Talk
                </button>
              </nav>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
