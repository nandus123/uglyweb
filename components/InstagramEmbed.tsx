"use client"

import { useState, useEffect } from "react"
import { Instagram, AlertCircle } from "lucide-react"

interface InstagramEmbedProps {
  url: string
  caption?: string
  className?: string
}

export default function InstagramEmbed({ url, caption, className = "" }: InstagramEmbedProps) {
  const [loaded, setLoaded] = useState(false)
  const [error, setError] = useState(false)

  useEffect(() => {
    // Cargar el script de Instagram embed
    const loadInstagramEmbed = () => {
      if (typeof window !== "undefined" && window.document && !document.getElementById("instagram-embed-script")) {
        const script = document.createElement("script")
        script.id = "instagram-embed-script"
        script.src = "//www.instagram.com/embed.js"
        script.async = true
        script.defer = true
        script.onload = () => {
          // Cuando el script se carga, procesamos los embeds
          if (window.instgrm) {
            window.instgrm.Embeds.process()
            setLoaded(true)
          }
        }
        script.onerror = () => {
          setError(true)
        }
        document.body.appendChild(script)
      } else if (window.instgrm) {
        // Si el script ya está cargado, solo procesamos
        window.instgrm.Embeds.process()
        setLoaded(true)
      }
    }

    loadInstagramEmbed()

    // Limpieza
    return () => {
      // No eliminamos el script para evitar problemas con otros embeds
    }
  }, [url])

  if (error) {
    return (
      <div className={`bg-red-900/20 border border-red-500/50 rounded-lg p-4 text-center ${className}`}>
        <AlertCircle className="mx-auto mb-2 text-red-400" size={24} />
        <p className="text-red-300 text-sm">No se pudo cargar el contenido de Instagram.</p>
        <a
          href={url}
          target="_blank"
          rel="noopener noreferrer"
          className="text-blue-400 hover:text-blue-300 text-xs mt-2 inline-block"
        >
          Ver en Instagram
        </a>
      </div>
    )
  }

  return (
    <div className={`instagram-embed-container ${className}`}>
      {!loaded && (
        <div className="flex items-center justify-center bg-zinc-900 rounded-lg p-8 aspect-square">
          <div className="text-center">
            <Instagram size={40} className="mx-auto mb-4 text-pink-500 animate-pulse" />
            <p className="text-white/70 text-sm">Cargando contenido de Instagram...</p>
          </div>
        </div>
      )}

      <blockquote
        className="instagram-media"
        data-instgrm-permalink={url}
        data-instgrm-version="14"
        style={{
          background: "#FFF",
          border: "0",
          borderRadius: "3px",
          boxShadow: "0 0 1px 0 rgba(0,0,0,0.5), 0 1px 10px 0 rgba(0,0,0,0.15)",
          margin: "1px",
          maxWidth: "540px",
          minWidth: "326px",
          padding: "0",
          width: "99.375%",
        }}
      >
        {caption && (
          <div style={{ padding: "16px" }}>
            <p style={{ margin: "8px 0", color: "#c9c8cd", fontSize: "14px", lineHeight: "18px" }}>{caption}</p>
          </div>
        )}
        <a
          href={url}
          target="_blank"
          rel="noopener noreferrer"
          style={{ display: !loaded ? "block" : "none", height: "0" }}
        >
          Ver en Instagram
        </a>
      </blockquote>
    </div>
  )
}

// Añadir la definición de tipos para window.instgrm
declare global {
  interface Window {
    instgrm?: {
      Embeds: {
        process: () => void
      }
    }
  }
}
