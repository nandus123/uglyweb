"use client"

import type React from "react"

import { useState } from "react"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Button } from "@/components/ui/button"
import type { Client } from "@/types/vendor"
import { CheckCircle } from "lucide-react"

interface ClientFormProps {
  client: Client
  setClient: (client: Client) => void
}

export default function ClientForm({ client, setClient }: ClientFormProps) {
  const [isSaved, setIsSaved] = useState(false)

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    setClient({ ...client, [name]: value })

    // Resetear el estado de guardado cuando se hacen cambios
    if (isSaved) {
      setIsSaved(false)
    }
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // Mostrar confirmación de guardado
    setIsSaved(true)

    // Ocultar la confirmación después de 3 segundos
    setTimeout(() => {
      setIsSaved(false)
    }, 3000)
  }

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-xl font-bold text-gray-800">Datos del Cliente</h2>

        {isSaved && (
          <div className="flex items-center gap-2 text-green-600 bg-green-50 px-3 py-1 rounded-full text-sm">
            <CheckCircle size={16} />
            <span>Datos guardados</span>
          </div>
        )}
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-2">
            <label htmlFor="name" className="block text-sm font-medium text-gray-700">
              Nombre del Cliente *
            </label>
            <Input
              id="name"
              name="name"
              value={client.name}
              onChange={handleChange}
              placeholder="Nombre completo"
              className="w-full"
              required
            />
          </div>

          <div className="space-y-2">
            <label htmlFor="phone" className="block text-sm font-medium text-gray-700">
              Teléfono / WhatsApp *
            </label>
            <Input
              id="phone"
              name="phone"
              value={client.phone}
              onChange={handleChange}
              placeholder="+1 (234) 567-8901"
              className="w-full"
              required
            />
            <p className="text-xs text-gray-500">Incluye el código de país (ej: +1 para EE.UU.)</p>
          </div>

          <div className="space-y-2">
            <label htmlFor="email" className="block text-sm font-medium text-gray-700">
              Email *
            </label>
            <Input
              id="email"
              name="email"
              type="email"
              value={client.email}
              onChange={handleChange}
              placeholder="cliente@ejemplo.com"
              className="w-full"
              required
            />
          </div>

          <div className="space-y-2">
            <label htmlFor="businessName" className="block text-sm font-medium text-gray-700">
              Nombre del Negocio
            </label>
            <Input
              id="businessName"
              name="businessName"
              value={client.businessName}
              onChange={handleChange}
              placeholder="Nombre de la empresa (opcional)"
              className="w-full"
            />
          </div>
        </div>

        <div className="space-y-2">
          <label htmlFor="notes" className="block text-sm font-medium text-gray-700">
            Notas Adicionales
          </label>
          <Textarea
            id="notes"
            name="notes"
            value={client.notes}
            onChange={handleChange}
            placeholder="Información adicional, requerimientos especiales, etc."
            className="w-full h-32"
          />
        </div>

        <Button type="submit" className="bg-cta hover:bg-[#0058cc]">
          Guardar Datos del Cliente
        </Button>
      </form>
    </div>
  )
}
