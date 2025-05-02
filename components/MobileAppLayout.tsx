"use client"

import type React from "react"

import { useState, useEffect } from "react"
import { useMobile } from "@/hooks/use-mobile"
import MobileHeader from "./MobileHeader"
import AnimatedHeader from "./AnimatedHeader"
import { motion } from "framer-motion"

interface MobileAppLayoutProps {
  children: React.ReactNode
}

export default function MobileAppLayout({ children }: MobileAppLayoutProps) {
  const [activeSection, setActiveSection] = useState("showcase")
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const [showBanner, setShowBanner] = useState(true)
  const { isMobile, isLoaded } = useMobile()

  // Close mobile menu when switching between mobile and desktop
  useEffect(() => {
    if (isLoaded) {
      setIsMobileMenuOpen(false)
    }
  }, [isMobile, isLoaded])

  return (
    <>
      {isLoaded && (
        <>
          {isMobile ? (
            <MobileHeader activeSection={activeSection} setActiveSection={setActiveSection} />
          ) : (
            <AnimatedHeader
              activeSection={activeSection}
              setActiveSection={setActiveSection}
              isMobile={isMobile}
              showBanner={showBanner}
              isMobileMenuOpen={isMobileMenuOpen}
              setIsMobileMenuOpen={setIsMobileMenuOpen}
            />
          )}

          <motion.main initial={{ opacity: 0 }} animate={{ opacity: 1 }} className={`${isMobile ? "pt-16" : "pt-20"}`}>
            {children}
          </motion.main>
        </>
      )}
    </>
  )
}
