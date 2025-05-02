"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger, DialogClose } from "@/components/ui/dialog"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Send, CheckCircle, AlertCircle, X } from "lucide-react"
import { z } from "zod"
import { bowlbyOne } from "@/app/fonts"

// Esquema de validación para el formulario
const formSchema = z.object({
  name: z.string().min(2, { message: "El nombre debe tener al menos 2 caracteres" }),
  email: z.string().email({ message: "Por favor ingresa un email válido" }),
  phone: z.string().optional(),
  service: z.string().min(1, { message: "Por favor selecciona un servicio" }),
  message: z.string().min(10, { message: "El mensaje debe tener al menos 10 caracteres" }),
})

type FormData = z.infer<typeof formSchema>

// Lista de servicios disponibles
const services = [
  { id: "creative-direction", name: "Creative Direction" },
  { id: "motion-design", name: "Motion Design" },
  { id: "video-production", name: "Video Production" },
  { id: "brand-identity", name: "Brand Identity" },
  { id: "digital-design", name: "Digital Design" },
  { id: "3d-ar", name: "3D & AR Experiences" },
]

interface ContactModalProps {
  buttonText?: string
  buttonClassName?: string
}

export default function ContactModal({
  buttonText = "Contact",
  buttonClassName = "text-sm hover:text-cta transition-colors",
}: ContactModalProps) {
  const [formData, setFormData] = useState<FormData>({
    name: "",
    email: "",
    phone: "",
    service: "",
    message: "",
  })

  const [errors, setErrors] = useState<Partial<Record<keyof FormData, string>>>({})
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitStatus, setSubmitStatus] = useState<"idle" | "success" | "error">("idle")
  const [touched, setTouched] = useState<Partial<Record<keyof FormData, boolean>>>({})
  const [open, setOpen] = useState(false)

  const validateField = (field: keyof FormData, value: string) => {
    try {
      formSchema.shape[field].parse(value)
      setErrors((prev) => ({ ...prev, [field]: undefined }))
      return true
    } catch (error) {
      if (error instanceof z.ZodError) {
        setErrors((prev) => ({ ...prev, [field]: error.errors[0].message }))
        return false
      }
      return false
    }
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))

    if (touched[name as keyof FormData]) {
      validateField(name as keyof FormData, value)
    }
  }

  const handleSelectChange = (value: string) => {
    setFormData((prev) => ({ ...prev, service: value }))

    if (touched.service) {
      validateField("service", value)
    } else {
      setTouched((prev) => ({ ...prev, service: true }))
      validateField("service", value)
    }
  }

  const handleBlur = (e: React.FocusEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    setTouched((prev) => ({ ...prev, [name]: true }))
    validateField(name as keyof FormData, value)
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)
    setSubmitStatus("idle")

    // Validar todos los campos
    let isValid = true
    Object.entries(formData).forEach(([key, value]) => {
      // Ignorar la validación del teléfono ya que es opcional
      if (key === "phone") return

      const fieldValid = validateField(key as keyof FormData, value || "")
      if (!fieldValid) isValid = false
    })

    if (!isValid) {
      setIsSubmitting(false)
      setTouched({
        name: true,
        email: true,
        service: true,
        message: true,
      })
      return
    }

    try {
      // Simulamos una petición a un servidor
      await new Promise((resolve) => setTimeout(resolve, 1500))

      // En un caso real, aquí enviaríamos los datos a un endpoint
      console.log("Formulario enviado:", formData)

      // Mostrar mensaje de éxito
      setSubmitStatus("success")

      // Resetear el formulario después de 3 segundos
      setTimeout(() => {
        setFormData({ name: "", email: "", phone: "", service: "", message: "" })
        setSubmitStatus("idle")
        setTouched({})
        setOpen(false) // Cerrar el modal después de enviar con éxito
      }, 3000)
    } catch (error) {
      console.error("Error al enviar el formulario:", error)
      setSubmitStatus("error")
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <button className={buttonClassName}>{buttonText}</button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[500px] max-h-[90vh] overflow-y-auto bg-header border-accent">
        <div className="sticky top-0 flex justify-between items-center bg-header py-2 z-10">
          <DialogHeader>
            <DialogTitle className={`${bowlbyOne.className} text-2xl text-title`}>Contacta con nosotros</DialogTitle>
          </DialogHeader>
          <DialogClose className="rounded-full h-8 w-8 flex items-center justify-center hover:bg-white/10">
            <X size={18} className="text-dark" />
            <span className="sr-only">Cerrar</span>
          </DialogClose>
        </div>

        <div className="mt-4">
          <p className="text-dark mb-6">
            Cuéntanos sobre tu proyecto y nos pondremos en contacto contigo lo antes posible.
          </p>

          {submitStatus === "success" && (
            <div className="bg-accent/20 rounded-lg p-4 flex items-center gap-3 animate-in fade-in slide-in-from-bottom-5 duration-300 mb-6">
              <div className="bg-accent rounded-full p-2">
                <CheckCircle size={20} className="text-dark" />
              </div>
              <div>
                <h3 className="font-medium text-dark">¡Mensaje enviado con éxito!</h3>
                <p className="text-sm text-dark/70">Nos pondremos en contacto contigo pronto.</p>
              </div>
            </div>
          )}

          {submitStatus === "error" && (
            <div className="bg-hover/20 rounded-lg p-4 flex items-center gap-3 animate-in fade-in slide-in-from-bottom-5 duration-300 mb-6">
              <div className="bg-hover rounded-full p-2">
                <AlertCircle size={20} className="text-white" />
              </div>
              <div>
                <h3 className="font-medium text-dark">Ocurrió un error</h3>
                <p className="text-sm text-dark/70">Por favor intenta nuevamente más tarde.</p>
              </div>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="space-y-2">
              <label htmlFor="name" className="block text-sm text-dark">
                Nombre *
              </label>
              <Input
                type="text"
                id="name"
                name="name"
                value={formData.name}
                onChange={handleChange}
                onBlur={handleBlur}
                className={`w-full bg-white/50 border ${
                  errors.name && touched.name ? "border-hover" : "border-white/20"
                } rounded-md px-4 py-3 text-dark placeholder:text-dark/50 focus:outline-none focus:ring-2 focus:ring-cta/30`}
                placeholder="Tu nombre"
                disabled={isSubmitting || submitStatus === "success"}
              />
              {errors.name && touched.name && <p className="text-xs text-hover mt-1">{errors.name}</p>}
            </div>

            <div className="space-y-2">
              <label htmlFor="email" className="block text-sm text-dark">
                Email *
              </label>
              <Input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                onBlur={handleBlur}
                className={`w-full bg-white/50 border ${
                  errors.email && touched.email ? "border-hover" : "border-white/20"
                } rounded-md px-4 py-3 text-dark placeholder:text-dark/50 focus:outline-none focus:ring-2 focus:ring-cta/30`}
                placeholder="tu@email.com"
                disabled={isSubmitting || submitStatus === "success"}
              />
              {errors.email && touched.email && <p className="text-xs text-hover mt-1">{errors.email}</p>}
            </div>

            <div className="space-y-2">
              <label htmlFor="phone" className="block text-sm text-dark">
                Teléfono (opcional)
              </label>
              <Input
                type="tel"
                id="phone"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                onBlur={handleBlur}
                className="w-full bg-white/50 border border-white/20 rounded-md px-4 py-3 text-dark placeholder:text-dark/50 focus:outline-none focus:ring-2 focus:ring-cta/30"
                placeholder="+1 (234) 567-890"
                disabled={isSubmitting || submitStatus === "success"}
              />
            </div>

            <div className="space-y-2">
              <label htmlFor="service" className="block text-sm text-dark">
                Servicio que te interesa *
              </label>
              <Select
                value={formData.service}
                onValueChange={handleSelectChange}
                disabled={isSubmitting || submitStatus === "success"}
              >
                <SelectTrigger
                  className={`w-full bg-white/50 border ${
                    errors.service && touched.service ? "border-hover" : "border-white/20"
                  } rounded-md px-4 py-3 text-dark placeholder:text-dark/50 focus:outline-none focus:ring-2 focus:ring-cta/30 h-auto`}
                >
                  <SelectValue placeholder="Selecciona un servicio" />
                </SelectTrigger>
                <SelectContent className="bg-header border-white/20">
                  {services.map((service) => (
                    <SelectItem key={service.id} value={service.id} className="text-dark hover:bg-white/10">
                      {service.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              {errors.service && touched.service && <p className="text-xs text-hover mt-1">{errors.service}</p>}
            </div>

            <div className="space-y-2">
              <label htmlFor="message" className="block text-sm text-dark">
                Detalles del proyecto *
              </label>
              <Textarea
                id="message"
                name="message"
                value={formData.message}
                onChange={handleChange}
                onBlur={handleBlur}
                rows={5}
                className={`w-full bg-white/50 border ${
                  errors.message && touched.message ? "border-hover" : "border-white/20"
                } rounded-md px-4 py-3 text-dark placeholder:text-dark/50 focus:outline-none focus:ring-2 focus:ring-cta/30`}
                placeholder="Cuéntanos sobre tu proyecto..."
                disabled={isSubmitting || submitStatus === "success"}
              />
              {errors.message && touched.message && <p className="text-xs text-hover mt-1">{errors.message}</p>}
            </div>

            <Button
              type="submit"
              className="btn-vibrant w-full py-6"
              disabled={isSubmitting || submitStatus === "success"}
            >
              {isSubmitting ? (
                <span className="flex items-center gap-2">
                  <div className="animate-spin rounded-full h-4 w-4 border-2 border-white border-t-transparent"></div>
                  Enviando...
                </span>
              ) : submitStatus === "success" ? (
                <span className="flex items-center gap-2">
                  <CheckCircle size={16} />
                  ¡Enviado!
                </span>
              ) : (
                <span className="flex items-center gap-2">
                  <Send size={16} />
                  Enviar mensaje
                </span>
              )}
            </Button>
          </form>
        </div>
      </DialogContent>
    </Dialog>
  )
}
