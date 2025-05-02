"use client"

import { useState } from "react"

interface SectionIndicatorsProps {
  sections: { id: string }[]
  activeSection: string
  onSectionChange: (sectionId: string) => void
  isVisible?: boolean
}

export default function SectionIndicators({
  sections,
  activeSection,
  onSectionChange,
  isVisible = true,
}: SectionIndicatorsProps) {
  const [isTransitioning, setIsTransitioning] = useState(false)

  if (!isVisible) return null

  const handleSectionChange = (sectionId: string) => {
    if (isTransitioning) return

    console.log(`SectionIndicators: Changing to section ${sectionId}`)
    setIsTransitioning(true)

    onSectionChange(sectionId)

    try {
      const sectionElement = document.getElementById(sectionId)
      if (sectionElement) {
        sectionElement.scrollIntoView({ behavior: "smooth", block: "start" })
      }
    } catch (e) {
      console.error("Error in SectionIndicators scroll:", e)
    }

    setTimeout(() => {
      setIsTransitioning(false)
    }, 1000)
  }

  return (
    <div
      className="fixed right-4 top-1/2 transform -translate-y-1/2 z-[9999]"
      style={{
        pointerEvents: "auto",
      }}
    >
      <div className="flex flex-col gap-2">
        {sections.map((section) => (
          <button
            key={section.id}
            onClick={() => handleSectionChange(section.id)}
            className="group relative"
            disabled={isTransitioning}
            aria-label={`Navigate to ${section.id} section`}
          >
            {/* Indicador ultra minimalista */}
            <div
              className={`w-1 h-1 rounded-full transition-all duration-300 
                ${activeSection === section.id ? "bg-white scale-125" : "bg-white/30"}`}
              style={{
                cursor: isTransitioning ? "wait" : "pointer",
              }}
            />

            {/* Etiqueta que aparece al hacer hover - más pequeña y sutil */}
            <div className="absolute right-4 top-1/2 -translate-y-1/2 opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-black/50 backdrop-blur-sm text-white text-[10px] px-1.5 py-0.5 rounded whitespace-nowrap">
              {section.id.charAt(0).toUpperCase() + section.id.slice(1)}
            </div>
          </button>
        ))}
      </div>
    </div>
  )
}
