"use client"

import type React from "react"

import { useState, useEffect } from "react"
import { Mail } from "lucide-react"

interface EmailLinkProps {
  displayEmail: string
  actualEmail: string
  className?: string
  showIcon?: boolean
}

export default function EmailLink({
  displayEmail = "info@uglycontent.com",
  actualEmail = "info@uglycontent.com",
  className = "text-dark hover:text-cta transition-colors",
  showIcon = true,
}: EmailLinkProps) {
  const [mounted, setMounted] = useState(false)

  // Solo ejecutamos código del lado del cliente después de montar el componente
  useEffect(() => {
    setMounted(true)
  }, [])

  const handleClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault()

    // Abrir el cliente de correo con la dirección real
    window.location.href = `mailto:${actualEmail}?subject=Consulta desde Ugly Content Website`

    // Alternativa: también podríamos registrar este clic para análisis
    console.log(`Email click redirected from ${displayEmail} to ${actualEmail}`)
  }

  if (!mounted) {
    // Durante SSR o antes de montar, mostramos solo la versión estática
    return (
      <span className={className}>
        {showIcon && <Mail size={20} className="inline-block mr-2" />}
        {displayEmail}
      </span>
    )
  }

  return (
    <a href={`mailto:${displayEmail}`} onClick={handleClick} className={className} aria-label="Send us an email">
      {showIcon && <Mail size={20} className="inline-block mr-2" />}
      {displayEmail}
    </a>
  )
}
