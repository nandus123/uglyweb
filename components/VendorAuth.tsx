"use client"

import type React from "react"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { bowlbyOne } from "@/app/fonts"
import { Lock, AlertCircle, LogIn } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"

interface VendorAuthProps {
  isOpen: boolean
  onClose: () => void
}

export default function VendorAuth({ isOpen, onClose }: VendorAuthProps) {
  const [password, setPassword] = useState("")
  const [error, setError] = useState<string | null>(null)
  const [isLoading, setIsLoading] = useState(false)
  const router = useRouter()

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)
    setError(null)

    // Simular una pequeña demora para dar sensación de procesamiento
    setTimeout(() => {
      // Verificar la contraseña (en este caso, "sales")
      if (password === "sales") {
        // Guardar el estado de autenticación en sessionStorage
        sessionStorage.setItem("vendorAuthenticated", "true")

        // Redirigir al dashboard de vendedor
        router.push("/vendor-dashboard")
        onClose()
      } else {
        setError("Contraseña incorrecta. Por favor, inténtalo de nuevo.")
      }

      setIsLoading(false)
    }, 800)
  }

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-md bg-white border-accent">
        <DialogHeader>
          <DialogTitle className={`${bowlbyOne.className} text-2xl text-title mb-2`}>Acceso de Vendedor</DialogTitle>
        </DialogHeader>

        <div className="space-y-4">
          <p className="text-dark text-sm">Ingresa la contraseña para acceder al panel de vendedor.</p>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-2">
              <label htmlFor="password" className="text-sm font-medium text-dark">
                Contraseña
              </label>
              <div className="relative">
                <Input
                  id="password"
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="bg-white/50 border-black/10 text-dark pl-10"
                  placeholder="Ingresa la contraseña"
                  required
                />
                <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 text-dark/50" size={16} />
              </div>
            </div>

            {error && (
              <div className="bg-red-50 border border-red-200 rounded-md p-3 flex items-start gap-2">
                <AlertCircle size={18} className="text-red-500 flex-shrink-0 mt-0.5" />
                <p className="text-sm text-red-700">{error}</p>
              </div>
            )}

            <Button type="submit" className="bg-cta text-white hover:bg-[#0058cc] w-full py-5" disabled={isLoading}>
              {isLoading ? (
                <span className="flex items-center gap-2">
                  <div className="animate-spin rounded-full h-4 w-4 border-2 border-white border-t-transparent"></div>
                  Verificando...
                </span>
              ) : (
                <span className="flex items-center gap-2">
                  <LogIn size={16} />
                  Acceder al panel
                </span>
              )}
            </Button>
          </form>
        </div>
      </DialogContent>
    </Dialog>
  )
}
