"use client"

import type React from "react"

import { useState } from "react"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogClose } from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Checkbox } from "@/components/ui/checkbox"
import { Label } from "@/components/ui/label"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Calendar } from "@/components/ui/calendar"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { X, CheckCircle, AlertCircle, CalendarIcon } from "lucide-react"
import { bowlbyOne } from "@/app/fonts"
import { z } from "zod"
import { format } from "date-fns"
import { es } from "date-fns/locale"

// Esquema de validación para el formulario
const formSchema = z.object({
  name: z.string().min(2, { message: "El nombre debe tener al menos 2 caracteres" }),
  email: z.string().email({ message: "Por favor ingresa un email válido" }),
  phone: z.string().min(5, { message: "Por favor ingresa un número de teléfono válido" }),
  services: z.array(z.string()).min(1, { message: "Por favor selecciona al menos un servicio" }),
  startDate: z.date().optional(),
  description: z.string().optional(),
  contactMethod: z.string().min(1, { message: "Por favor selecciona un método de contacto" }),
  foundUs: z.string().min(1, { message: "Por favor selecciona cómo nos encontraste" }),
})

type FormData = z.infer<typeof formSchema>

// Opciones para los servicios
const serviceOptions = [
  { id: "photography", label: "📸 Fotografía" },
  { id: "podcast", label: "🎙️ Podcast" },
  { id: "graphic-design", label: "🎨 Diseño Gráfico" },
  { id: "social-media", label: "📱 Contenido para Redes Sociales" },
]

// Opciones para método de contacto
const contactMethodOptions = [
  { id: "call", label: "📞 Llamada" },
  { id: "whatsapp", label: "💬 WhatsApp" },
  { id: "email", label: "📧 Email" },
]

// Opciones para cómo nos encontraron
const foundUsOptions = [
  { id: "google", label: "Google" },
  { id: "social-media", label: "Redes Sociales" },
  { id: "recommendation", label: "Recomendación" },
  { id: "other", label: "Otro" },
]

interface QuoteRequestFormProps {
  isOpen: boolean
  onClose: () => void
}

export default function QuoteRequestForm({ isOpen, onClose }: QuoteRequestFormProps) {
  const [formData, setFormData] = useState<FormData>({
    name: "",
    email: "",
    phone: "",
    services: [],
    startDate: undefined,
    description: "",
    contactMethod: "",
    foundUs: "",
  })

  const [errors, setErrors] = useState<Partial<Record<keyof FormData, string>>>({})
  const [touched, setTouched] = useState<Partial<Record<keyof FormData, boolean>>>({})
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitStatus, setSubmitStatus] = useState<"idle" | "success" | "error">("idle")

  const validateField = (field: keyof FormData, value: any) => {
    try {
      if (field === "services") {
        formSchema.shape[field].parse(value)
      } else {
        formSchema.shape[field].parse(value)
      }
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

  const handleTextChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))

    if (touched[name as keyof FormData]) {
      validateField(name as keyof FormData, value)
    }
  }

  const handleDateChange = (date: Date | undefined) => {
    setFormData((prev) => ({ ...prev, startDate: date }))
    setTouched((prev) => ({ ...prev, startDate: true }))
  }

  const handleServiceToggle = (serviceId: string, checked: boolean) => {
    const updatedServices = checked
      ? [...formData.services, serviceId]
      : formData.services.filter((id) => id !== serviceId)

    setFormData((prev) => ({ ...prev, services: updatedServices }))
    setTouched((prev) => ({ ...prev, services: true }))
    validateField("services", updatedServices)
  }

  const handleRadioChange = (field: keyof FormData, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }))
    setTouched((prev) => ({ ...prev, [field]: true }))
    validateField(field, value)
  }

  const handleBlur = (e: React.FocusEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    setTouched((prev) => ({ ...prev, [name]: true }))
    validateField(name as keyof FormData, value)
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)

    // Validar todos los campos
    let isValid = true
    Object.entries(formSchema.shape).forEach(([key]) => {
      const fieldKey = key as keyof FormData
      // Saltamos la validación de campos opcionales
      if (fieldKey === "description" || fieldKey === "startDate") return

      const fieldValid = validateField(fieldKey, formData[fieldKey])
      if (!fieldValid) isValid = false
      setTouched((prev) => ({ ...prev, [fieldKey]: true }))
    })

    if (!isValid) {
      setIsSubmitting(false)
      return
    }

    try {
      // Simulamos una petición a un servidor
      await new Promise((resolve) => setTimeout(resolve, 1500))

      // En un caso real, aquí enviaríamos los datos a un endpoint
      console.log("Quote request submitted:", formData)

      // Mostrar mensaje de éxito
      setSubmitStatus("success")

      // Resetear el formulario después de 3 segundos
      setTimeout(() => {
        setFormData({
          name: "",
          email: "",
          phone: "",
          services: [],
          startDate: undefined,
          description: "",
          contactMethod: "",
          foundUs: "",
        })
        setTouched({})
        setSubmitStatus("idle")
        onClose()
      }, 3000)
    } catch (error) {
      console.error("Error submitting quote request:", error)
      setSubmitStatus("error")
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-[600px] max-h-[90vh] overflow-y-auto bg-header border-accent">
        <div className="sticky top-0 flex justify-between items-center bg-header py-2 z-10">
          <DialogHeader>
            <DialogTitle className={`${bowlbyOne.className} text-2xl text-title`}>
              📋 Formulario express para clientes de UGLY Content
            </DialogTitle>
          </DialogHeader>
          <DialogClose className="rounded-full h-8 w-8 flex items-center justify-center hover:bg-white/10">
            <X size={18} className="text-dark" />
            <span className="sr-only">Cerrar</span>
          </DialogClose>
        </div>

        {submitStatus === "success" && (
          <div className="bg-accent/20 rounded-lg p-4 flex items-center gap-3 animate-in fade-in slide-in-from-bottom-5 duration-300">
            <div className="bg-accent rounded-full p-2">
              <CheckCircle size={20} className="text-dark" />
            </div>
            <div>
              <h3 className="font-medium text-dark">¡Solicitud enviada con éxito!</h3>
              <p className="text-sm text-dark/70">Nos pondremos en contacto contigo pronto.</p>
            </div>
          </div>
        )}

        {submitStatus === "error" && (
          <div className="bg-hover/20 rounded-lg p-4 flex items-center gap-3 animate-in fade-in slide-in-from-bottom-5 duration-300">
            <div className="bg-hover rounded-full p-2">
              <AlertCircle size={20} className="text-white" />
            </div>
            <div>
              <h3 className="font-medium text-dark">Ha ocurrido un error</h3>
              <p className="text-sm text-dark/70">Por favor intenta nuevamente o contáctanos directamente.</p>
            </div>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="space-y-4">
            {/* 1. Nombre */}
            <div className="space-y-2">
              <Label htmlFor="name" className="text-dark">
                1. ¿Cómo te llamás?
              </Label>
              <Input
                id="name"
                name="name"
                value={formData.name}
                onChange={handleTextChange}
                onBlur={handleBlur}
                className={`w-full bg-white/50 border ${
                  errors.name && touched.name ? "border-hover" : "border-white/20"
                } rounded-md px-4 py-3 text-dark placeholder:text-dark/50`}
                placeholder="Nombre y apellido"
              />
              {errors.name && touched.name && <p className="text-xs text-hover mt-1">{errors.name}</p>}
            </div>

            {/* 2. Email */}
            <div className="space-y-2">
              <Label htmlFor="email" className="text-dark">
                2. ¿Cuál es tu mejor email?
              </Label>
              <Input
                id="email"
                name="email"
                type="email"
                value={formData.email}
                onChange={handleTextChange}
                onBlur={handleBlur}
                className={`w-full bg-white/50 border ${
                  errors.email && touched.email ? "border-hover" : "border-white/20"
                } rounded-md px-4 py-3 text-dark placeholder:text-dark/50`}
                placeholder="Email de contacto"
              />
              {errors.email && touched.email && <p className="text-xs text-hover mt-1">{errors.email}</p>}
            </div>

            {/* 3. Teléfono */}
            <div className="space-y-2">
              <Label htmlFor="phone" className="text-dark">
                3. ¿Y tu número de teléfono?
              </Label>
              <Input
                id="phone"
                name="phone"
                value={formData.phone}
                onChange={handleTextChange}
                onBlur={handleBlur}
                className={`w-full bg-white/50 border ${
                  errors.phone && touched.phone ? "border-hover" : "border-white/20"
                } rounded-md px-4 py-3 text-dark placeholder:text-dark/50`}
                placeholder="WhatsApp o llamado rápido"
              />
              {errors.phone && touched.phone && <p className="text-xs text-hover mt-1">{errors.phone}</p>}
            </div>

            {/* 4. Servicios */}
            <div className="space-y-2">
              <Label className="text-dark block mb-2">4. ¿Qué servicio estás buscando?</Label>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {serviceOptions.map((service) => (
                  <div key={service.id} className="flex items-center space-x-2">
                    <Checkbox
                      id={service.id}
                      checked={formData.services.includes(service.id)}
                      onCheckedChange={(checked) => handleServiceToggle(service.id, checked === true)}
                    />
                    <Label htmlFor={service.id} className="text-dark">
                      {service.label}
                    </Label>
                  </div>
                ))}
              </div>
              {errors.services && touched.services && <p className="text-xs text-hover mt-1">{errors.services}</p>}
            </div>

            {/* 5. Fecha de inicio */}
            <div className="space-y-2">
              <Label htmlFor="startDate" className="text-dark">
                5. ¿Cuándo te gustaría empezar?
              </Label>
              <Popover>
                <PopoverTrigger asChild>
                  <Button
                    variant="outline"
                    className={`w-full justify-start text-left font-normal bg-white/50 border ${
                      errors.startDate && touched.startDate ? "border-hover" : "border-white/20"
                    } rounded-md px-4 py-3 text-dark`}
                  >
                    <CalendarIcon className="mr-2 h-4 w-4" />
                    {formData.startDate ? (
                      format(formData.startDate, "PPP", { locale: es })
                    ) : (
                      <span className="text-dark/50">Fecha aproximada</span>
                    )}
                  </Button>
                </PopoverTrigger>
                <PopoverContent className="w-auto p-0" align="start">
                  <Calendar
                    mode="single"
                    selected={formData.startDate}
                    onSelect={handleDateChange}
                    initialFocus
                    disabled={(date) => date < new Date()}
                  />
                </PopoverContent>
              </Popover>
            </div>

            {/* 6. Descripción */}
            <div className="space-y-2">
              <Label htmlFor="description" className="text-dark">
                6. Contanos un poquito más (opcional):
              </Label>
              <Textarea
                id="description"
                name="description"
                value={formData.description}
                onChange={handleTextChange}
                rows={3}
                className="w-full bg-white/50 border border-white/20 rounded-md px-4 py-3 text-dark placeholder:text-dark/50"
                placeholder='Texto libre corto. Ejemplo: "Es un cumple de 15", "Queremos hacer un podcast de 5 episodios", etc.'
              />
            </div>

            {/* 7. Método de contacto */}
            <div className="space-y-2">
              <Label className="text-dark block mb-2">7. ¿Preferís que te contactemos por:</Label>
              <RadioGroup
                value={formData.contactMethod}
                onValueChange={(value) => handleRadioChange("contactMethod", value)}
                className="space-y-2"
              >
                {contactMethodOptions.map((option) => (
                  <div key={option.id} className="flex items-center space-x-2">
                    <RadioGroupItem value={option.id} id={`contact-${option.id}`} />
                    <Label htmlFor={`contact-${option.id}`} className="text-dark">
                      {option.label}
                    </Label>
                  </div>
                ))}
              </RadioGroup>
              {errors.contactMethod && touched.contactMethod && (
                <p className="text-xs text-hover mt-1">{errors.contactMethod}</p>
              )}
            </div>

            {/* 8. Cómo nos encontraron */}
            <div className="space-y-2">
              <Label className="text-dark block mb-2">8. ¿Cómo nos encontraste?</Label>
              <RadioGroup
                value={formData.foundUs}
                onValueChange={(value) => handleRadioChange("foundUs", value)}
                className="space-y-2"
              >
                {foundUsOptions.map((option) => (
                  <div key={option.id} className="flex items-center space-x-2">
                    <RadioGroupItem value={option.id} id={`found-${option.id}`} />
                    <Label htmlFor={`found-${option.id}`} className="text-dark">
                      {option.label}
                    </Label>
                  </div>
                ))}
              </RadioGroup>
              {errors.foundUs && touched.foundUs && <p className="text-xs text-hover mt-1">{errors.foundUs}</p>}
            </div>
          </div>

          <Button
            type="submit"
            className="bg-cta text-white hover:bg-[#0058cc] w-full py-6 text-lg"
            disabled={isSubmitting || submitStatus === "success"}
          >
            {isSubmitting ? (
              <span className="flex items-center gap-2">
                <div className="animate-spin rounded-full h-4 w-4 border-2 border-white border-t-transparent"></div>
                Enviando...
              </span>
            ) : (
              <span className="flex items-center justify-center gap-2">🔵 ¡Quiero empezar!</span>
            )}
          </Button>
        </form>
      </DialogContent>
    </Dialog>
  )
}
