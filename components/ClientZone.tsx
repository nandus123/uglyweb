"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Lock, Download, X, Check } from "lucide-react"
import { bowlbyOne } from "@/app/fonts"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { Alert, AlertDescription } from "@/components/ui/alert"

interface ClientData {
  name: string
  driveUrl: string
}

// ===== BASE DE DATOS DE CLIENTES - MODIFICABLE =====
// Esta sería la base de datos de clientes con sus claves y URLs de Google Drive
// En una implementación real, esto vendría de una base de datos segura
const clientDatabase: Record<string, ClientData> = {
  // Clientes originales
  client123: {
    name: "Estudio Fotográfico Luz",
    driveUrl: "https://drive.google.com/drive/folders/example1",
  },
  creative456: {
    name: "Agencia Creativa Impulso",
    driveUrl: "https://drive.google.com/drive/folders/example2",
  },
  brand789: {
    name: "Marca Textil Urbana",
    driveUrl: "https://drive.google.com/drive/folders/example3",
  },
  demo: {
    name: "Cliente Demo",
    driveUrl: "https://drive.google.com/drive/folders/1gKL66flgTueXUlGYRA8wQBjcGcRFiy6Q?usp=drive_link",
  },

  // Nuevos clientes añadidos (total: 10 clientes)
  fashion101: {
    name: "Fashion Forward Studio",
    driveUrl: "https://drive.google.com/drive/folders/fashion-forward-portfolio",
  },
  tech202: {
    name: "TechVision Solutions",
    driveUrl: "https://drive.google.com/drive/folders/techvision-projects",
  },
  food303: {
    name: "Gourmet Visuals",
    driveUrl: "https://drive.google.com/drive/folders/gourmet-visuals-catalog",
  },
  beauty404: {
    name: "Beauty Essence",
    driveUrl: "https://drive.google.com/drive/folders/beauty-essence-campaign",
  },
  sport505: {
    name: "Athletic Performance",
    driveUrl: "https://drive.google.com/drive/folders/athletic-performance-media",
  },
  travel606: {
    name: "Wanderlust Adventures",
    driveUrl: "https://drive.google.com/drive/folders/wanderlust-content",
  },
  music707: {
    name: "Rhythm Productions",
    driveUrl: "https://drive.google.com/drive/folders/rhythm-productions-videos",
  },
  realestate808: {
    name: "Luxury Properties",
    driveUrl: "https://drive.google.com/drive/folders/luxury-properties-showcase",
  },
  automotive909: {
    name: "Premium Motors",
    driveUrl: "https://drive.google.com/drive/folders/premium-motors-media",
  },
  education010: {
    name: "Learning Innovations",
    driveUrl: "https://drive.google.com/drive/folders/learning-innovations-content",
  },
}
// ===== FIN DE BASE DE DATOS DE CLIENTES =====

export default function ClientZone() {
  const [accessKey, setAccessKey] = useState("")
  const [clientData, setClientData] = useState<ClientData | null>(null)
  const [error, setError] = useState<string | null>(null)
  const [isLoading, setIsLoading] = useState(false)
  const [showSuccess, setShowSuccess] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)
    setError(null)

    // Simulamos una pequeña demora para dar sensación de procesamiento
    setTimeout(() => {
      const client = clientDatabase[accessKey]

      if (client) {
        setClientData(client)
        setShowSuccess(true)
        setError(null)
      } else {
        setClientData(null)
        setError("Clave de acceso incorrecta. Por favor, verifica e intenta nuevamente.")
      }

      setIsLoading(false)
    }, 800)
  }

  const handleRedirect = () => {
    if (clientData?.driveUrl) {
      window.open(clientData.driveUrl, "_blank")
    }
  }

  const resetForm = () => {
    setAccessKey("")
    setClientData(null)
    setError(null)
    setShowSuccess(false)
  }

  // Lista de claves de acceso disponibles para mostrar como ayuda
  const availableKeys = ["demo", "client123", "fashion101", "tech202", "food303"]

  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button
          className="bg-cta text-white hover:bg-hover hover:text-black rounded-full px-6 py-5 flex items-center gap-2"
          aria-label="Acceso a Client Zone"
        >
          <Lock size={16} />
          Client Zone
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-md bg-header border-accent">
        <DialogHeader>
          <DialogTitle className={`${bowlbyOne.className} text-2xl text-title mb-2`}>Client Zone</DialogTitle>
        </DialogHeader>

        {!showSuccess ? (
          <div className="space-y-4">
            <p className="text-dark text-sm">
              Ingresa tu clave de acceso para ver y descargar tus archivos desde nuestra carpeta compartida.
            </p>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="space-y-2">
                <label htmlFor="accessKey" className="text-sm font-medium text-dark">
                  Clave de acceso
                </label>
                <div className="relative">
                  <Input
                    id="accessKey"
                    type="password"
                    value={accessKey}
                    onChange={(e) => setAccessKey(e.target.value)}
                    className="bg-white/50 border-black/10 text-dark pl-10"
                    placeholder="Ingresa tu clave de acceso"
                    required
                  />
                  <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 text-dark/50" size={16} />
                </div>
                <p className="text-xs text-dark/70">
                  Para pruebas, puedes usar alguna de estas claves: {availableKeys.join(", ")}
                </p>
              </div>

              {error && (
                <Alert variant="destructive" className="bg-hover/20 border-hover text-dark">
                  <AlertDescription>{error}</AlertDescription>
                </Alert>
              )}

              <Button
                type="submit"
                className="bg-cta text-white hover:bg-hover hover:text-black w-full py-5"
                disabled={isLoading}
              >
                {isLoading ? (
                  <span className="flex items-center gap-2">
                    <div className="animate-spin rounded-full h-4 w-4 border-2 border-white border-t-transparent"></div>
                    Verificando...
                  </span>
                ) : (
                  <span className="flex items-center gap-2">
                    <Lock size={16} />
                    Acceder a mis archivos
                  </span>
                )}
              </Button>
            </form>
          </div>
        ) : (
          <div className="space-y-6">
            <div className="bg-accent/20 rounded-lg p-4 flex items-center gap-3">
              <div className="bg-accent rounded-full p-2">
                <Check size={20} className="text-white" />
              </div>
              <div>
                <h3 className="font-medium text-dark">¡Acceso verificado!</h3>
                <p className="text-sm text-dark/70">Bienvenido/a, {clientData?.name}</p>
              </div>
            </div>

            <div className="space-y-4">
              <p className="text-dark text-sm">
                Ahora puedes acceder a tu carpeta compartida en Google Drive donde encontrarás todos tus archivos listos
                para descargar.
              </p>

              <Button
                onClick={handleRedirect}
                className="bg-cta text-white hover:bg-hover hover:text-black w-full py-5"
              >
                <span className="flex items-center gap-2">
                  <Download size={16} />
                  Ir a mi carpeta de Google Drive
                </span>
              </Button>

              <Button variant="outline" onClick={resetForm} className="w-full py-5 border-cta text-cta hover:bg-cta/10">
                <span className="flex items-center gap-2">
                  <X size={16} />
                  Cerrar sesión
                </span>
              </Button>
            </div>
          </div>
        )}
      </DialogContent>
    </Dialog>
  )
}
