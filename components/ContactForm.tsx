"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Send, CheckCircle, AlertCircle } from "lucide-react"
import { z } from "zod"

// Esquema de validación para el formulario
const formSchema = z.object({
  name: z.string().min(2, { message: "El nombre debe tener al menos 2 caracteres" }),
  email: z.string().email({ message: "Por favor ingresa un email válido" }),
  message: z.string().min(10, { message: "El mensaje debe tener al menos 10 caracteres" }),
})

type FormData = z.infer<typeof formSchema>

export default function ContactForm() {
  const [formData, setFormData] = useState<FormData>({
    name: "",
    email: "",
    message: "",
  })

  const [errors, setErrors] = useState<Partial<Record<keyof FormData, string>>>({})
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitStatus, setSubmitStatus] = useState<"idle" | "success" | "error">("idle")
  const [touched, setTouched] = useState<Partial<Record<keyof FormData, boolean>>>({})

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

  const handleBlur = (e: React.FocusEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    setTouched((prev) => ({ ...prev, [name]: true }))
    validateField(name as keyof FormData, value)
  }

  // Modificar la función handleSubmit para enviar los datos al backend
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)
    setSubmitStatus("idle")

    // Validar todos los campos
    let isValid = true
    Object.entries(formData).forEach(([key, value]) => {
      const fieldValid = validateField(key as keyof FormData, value)
      if (!fieldValid) isValid = false
    })

    if (!isValid) {
      setIsSubmitting(false)
      setTouched({
        name: true,
        email: true,
        message: true,
      })
      return
    }

    try {
      // Enviar datos al backend
      const formDataToSend = new FormData()
      formDataToSend.append("name", formData.name)
      formDataToSend.append("email", formData.email)
      formDataToSend.append("message", formData.message)

      const response = await fetch("/contact-form-handler.php", {
        method: "POST",
        body: formDataToSend,
      })

      const result = await response.json()

      if (result.status === "success") {
        setSubmitStatus("success")
      } else {
        setSubmitStatus("error")
      }

      // Resetear el formulario después de 3 segundos
      setTimeout(() => {
        setFormData({ name: "", email: "", message: "" })
        setSubmitStatus("idle")
        setTouched({})
      }, 3000)
    } catch (error) {
      console.error("Error al enviar el formulario:", error)
      setSubmitStatus("error")
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <div className="space-y-6">
      {submitStatus === "success" && (
        <div className="bg-accent/20 rounded-lg p-4 flex items-center gap-3 animate-in fade-in slide-in-from-bottom-5 duration-300">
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
        <div className="bg-hover/20 rounded-lg p-4 flex items-center gap-3 animate-in fade-in slide-in-from-bottom-5 duration-300">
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
            Nombre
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
            Email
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
          <label htmlFor="message" className="block text-sm text-dark">
            Detalles del proyecto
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

        <Button type="submit" className="btn-vibrant w-full py-6" disabled={isSubmitting || submitStatus === "success"}>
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
              Let's Talk
            </span>
          )}
        </Button>
      </form>
    </div>
  )
}
