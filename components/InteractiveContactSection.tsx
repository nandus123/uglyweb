"use client"

import type React from "react"

import { useState, useRef, useEffect } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { bowlbyOne } from "@/app/fonts"
import { Phone, Mail, MapPin, Send, Instagram, Twitter, CheckCircle, AlertCircle, Clock } from "lucide-react"
import { z } from "zod"

// Esquema de validación para el formulario
const formSchema = z.object({
  name: z.string().min(2, { message: "Name must be at least 2 characters" }),
  email: z.string().email({ message: "Please enter a valid email" }),
  message: z.string().min(10, { message: "Message must be at least 10 characters" }),
  service: z.string().optional(),
})

type FormData = z.infer<typeof formSchema>

// Opciones de servicios
const serviceOptions = [
  { id: "strategy", label: "Strategy" },
  { id: "advertising", label: "Advertising" },
  { id: "motion", label: "Motion Design" },
  { id: "video", label: "Video Production" },
  { id: "branding", label: "Brand Identity" },
  { id: "digital", label: "Digital Design" },
]

/**
 * =====================================================================
 * CONFIGURACIÓN DE CONTACTO
 * =====================================================================
 *
 * INFORMACIÓN DE CONTACTO:
 * - Email: info@uglycontent.com (buscar "mailto:" para cambiar)
 * - Teléfono: +1 786 867-3165 (buscar "tel:" para cambiar)
 * - Dirección: 6952 Ralston Place Dr., Tampa, FL (buscar "Address" para cambiar)
 * - Horario: Monday - Friday: 9AM - 6PM, Weekend: By appointment (buscar "Office Hours" para cambiar)
 *
 * REDES SOCIALES:
 * - Instagram: https://instagram.com/uglycontentt (buscar "instagram.com" para cambiar)
 * - Twitter: https://twitter.com (buscar "twitter.com" para cambiar)
 *
 * WHATSAPP:
 * - Número de WhatsApp para chat: 17868673165 (buscar "phoneNumber" para cambiar)
 *
 * FORMULARIO DE CONTACTO:
 * - Opciones de servicios: serviceOptions array (para añadir o quitar servicios)
 *
 * =====================================================================
 */

export default function InteractiveContactSection() {
  const [formData, setFormData] = useState<FormData>({
    name: "",
    email: "",
    message: "",
    service: "",
  })

  const [errors, setErrors] = useState<Partial<Record<keyof FormData, string>>>({})
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitStatus, setSubmitStatus] = useState<"idle" | "success" | "error">("idle")
  const [touched, setTouched] = useState<Partial<Record<keyof FormData, boolean>>>({})
  const [activeTab, setActiveTab] = useState<"form" | "chat">("form")
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 })
  const [cursorText, setCursorText] = useState("")
  const containerRef = useRef<HTMLDivElement>(null)
  const [currentTime, setCurrentTime] = useState(new Date())
  const [chatMessages, setChatMessages] = useState<{ type: "user" | "agent"; text: string }[]>([
    {
      type: "agent",
      text: "Hi there! This chat is connected to our WhatsApp. Send a message and we'll respond as soon as possible!",
    },
  ])
  const [chatInput, setChatInput] = useState("")
  const chatEndRef = useRef<HTMLDivElement>(null)
  const [isMobile, setIsMobile] = useState(false)

  // Actualizar la hora actual cada minuto
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date())
    }, 60000)

    return () => clearInterval(timer)
  }, [])

  // Detectar si es un dispositivo móvil
  useEffect(() => {
    setIsMobile(window.innerWidth <= 768) // Adjust the breakpoint as needed
  }, [])

  // Efecto para seguir el cursor
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (!containerRef.current) return

      const rect = containerRef.current.getBoundingClientRect()
      setMousePosition({
        x: e.clientX - rect.left,
        y: e.clientY - rect.top,
      })
    }

    const container = containerRef.current
    if (container) {
      container.addEventListener("mousemove", handleMouseMove)
    }

    return () => {
      if (container) {
        container.removeEventListener("mousemove", handleMouseMove)
      }
    }
  }, [])

  // Scroll al final del chat cuando hay nuevos mensajes
  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" })
  }, [chatMessages])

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

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))

    if (touched[name as keyof FormData]) {
      validateField(name as keyof FormData, value)
    }
  }

  const handleBlur = (e: React.FocusEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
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
      // Skip validation for optional fields
      if (key === "service") return

      const fieldValid = validateField(key as keyof FormData, value || "")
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
      // Simulamos una petición a un servidor
      await new Promise((resolve) => setTimeout(resolve, 1500))

      // En un caso real, aquí enviaríamos los datos a un endpoint
      console.log("Form submitted:", formData)

      // Mostrar mensaje de éxito
      setSubmitStatus("success")

      // Resetear el formulario después de 3 segundos
      setTimeout(() => {
        setFormData({ name: "", email: "", message: "", service: "" })
        setSubmitStatus("idle")
        setTouched({})
      }, 3000)
    } catch (error) {
      console.error("Error submitting form:", error)
      setSubmitStatus("error")
    } finally {
      setIsSubmitting(false)
    }
  }

  const handleChatSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!chatInput.trim()) return

    // Add user message to chat interface
    setChatMessages((prev) => [...prev, { type: "user", text: chatInput }])

    // Prepare WhatsApp message
    const message = encodeURIComponent(chatInput)

    // Número de WhatsApp para pruebas - puedes usar tu propio número para las pruebas
    const phoneNumber = "17868673165" // Sin el + para mayor compatibilidad

    // Store the message for WhatsApp
    const whatsappMessage = chatInput

    // Clear input
    setChatInput("")

    // Add a "sending to WhatsApp" message
    setChatMessages((prev) => [
      ...prev,
      {
        type: "agent",
        text: "Connecting you to WhatsApp... You'll be redirected in a moment.",
      },
    ])

    // Delay to show the message before redirecting
    setTimeout(() => {
      // Open WhatsApp with the message
      const whatsappURL = `https://wa.me/${phoneNumber}?text=${message}`
      window.open(whatsappURL, "_blank")

      // Add confirmation message after redirection
      setChatMessages((prev) => [
        ...prev,
        {
          type: "agent",
          text: "Your message has been sent to WhatsApp. If you weren't redirected, click here:",
        },
      ])

      // Add a clickable button as a backup
      setChatMessages((prev) => [
        ...prev,
        {
          type: "agent",
          text: `<a href="${whatsappURL}" target="_blank" class="bg-[#25D366] text-white px-4 py-2 rounded-md inline-flex items-center gap-2 mt-2 hover:bg-[#128C7E] transition-colors">Open WhatsApp <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"></path><polyline points="15 3 21 3 21 9"></polyline><line x1="10" y1="14" x2="21" y2="3"></line></svg></a>`,
        },
      ])
    }, 1000)
  }

  const handleMouseEnter = (text: string) => {
    setCursorText(text)
  }

  const handleMouseLeave = () => {
    setCursorText("")
  }

  return (
    <div className="py-8 md:py-12 relative" ref={containerRef}>
      {/* Título con efecto de seguimiento del cursor */}
      <div className="relative mb-8 md:mb-12">
        <h2
          className={`${bowlbyOne.className} text-3xl md:text-4xl lg:text-5xl text-black tracking-tight inline-block`}
        >
          GET IN TOUCH
        </h2>

        {/* Cursor personalizado - only show on desktop */}
        {!isMobile && cursorText && (
          <motion.div
            className="fixed w-auto h-auto px-3 py-1.5 bg-[#E5FF52] text-black rounded-full text-sm font-medium pointer-events-none z-50 whitespace-nowrap"
            animate={{
              x: mousePosition.x + 10,
              y: mousePosition.y + 10,
              opacity: 1,
              scale: 1,
            }}
            initial={{ opacity: 0, scale: 0.8 }}
            transition={{ type: "spring", damping: 10, stiffness: 100 }}
          >
            {cursorText}
          </motion.div>
        )}
      </div>

      {/* Tabs de navegación */}
      <div className="flex border-b border-gray-200 mb-6 md:mb-8 overflow-x-auto hide-scrollbar">
        <button
          className={`px-3 md:px-4 py-2 md:py-3 font-medium text-xs md:text-sm transition-colors relative ${activeTab === "form" ? "text-[#0072FF]" : "text-gray-500 hover:text-black"}`}
          onClick={() => setActiveTab("form")}
          onMouseEnter={() => handleMouseEnter("Contact Form")}
          onMouseLeave={handleMouseLeave}
        >
          CONTACT FORM
          {activeTab === "form" && (
            <motion.div
              className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#0072FF]"
              layoutId="activeContactTabIndicator"
            />
          )}
        </button>
        <button
          className={`px-3 md:px-4 py-2 md:py-3 font-medium text-xs md:text-sm transition-colors relative ${activeTab === "chat" ? "text-[#25D366]" : "text-gray-500 hover:text-black"}`}
          onClick={() => setActiveTab("chat")}
          onMouseEnter={() => handleMouseEnter("WhatsApp Chat")}
          onMouseLeave={handleMouseLeave}
        >
          WHATSAPP CHAT
          {activeTab === "chat" && (
            <motion.div
              className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#25D366]"
              layoutId="activeContactTabIndicator"
            />
          )}
        </button>
      </div>

      {/* Contenido de las tabs */}
      <AnimatePresence mode="wait">
        {activeTab === "form" && (
          <motion.div
            key="form"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            className="min-h-[400px]"
          >
            <div className="flex flex-col gap-8 md:gap-12">
              {/* Formulario */}
              <div className="w-full">
                {submitStatus === "success" && (
                  <motion.div
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="bg-green-50 rounded-lg p-4 flex items-center gap-3 mb-6"
                  >
                    <div className="bg-green-500 rounded-full p-2">
                      <CheckCircle size={20} className="text-white" />
                    </div>
                    <div>
                      <h3 className="font-medium text-gray-900">Message sent successfully!</h3>
                      <p className="text-sm text-gray-700">We'll get back to you within 24 hours.</p>
                    </div>
                  </motion.div>
                )}

                {submitStatus === "error" && (
                  <motion.div
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="bg-red-50 rounded-lg p-4 flex items-center gap-3 mb-6"
                  >
                    <div className="bg-red-500 rounded-full p-2">
                      <AlertCircle size={20} className="text-white" />
                    </div>
                    <div>
                      <h3 className="font-medium text-gray-900">Something went wrong</h3>
                      <p className="text-sm text-gray-700">Please try again or contact us directly.</p>
                    </div>
                  </motion.div>
                )}

                <form onSubmit={handleSubmit} className="space-y-4 md:space-y-6">
                  <div className="grid grid-cols-1 gap-4 md:gap-6">
                    <div className="space-y-2">
                      <label htmlFor="name" className="block text-sm font-medium text-gray-700">
                        Your Name *
                      </label>
                      <motion.div whileFocus={{ scale: 1.01 }} className="relative">
                        <input
                          type="text"
                          id="name"
                          name="name"
                          value={formData.name}
                          onChange={handleChange}
                          onBlur={handleBlur}
                          className={`w-full bg-white border ${
                            errors.name && touched.name ? "border-red-500" : "border-gray-300"
                          } rounded-md px-4 py-3 text-gray-900 placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-[#0072FF]/30 focus:border-[#0072FF]`}
                          placeholder="John Doe"
                          disabled={isSubmitting || submitStatus === "success"}
                        />
                        {errors.name && touched.name && (
                          <motion.p
                            initial={{ opacity: 0, y: -10 }}
                            animate={{ opacity: 1, y: 0 }}
                            className="text-xs text-red-500 mt-1"
                          >
                            {errors.name}
                          </motion.p>
                        )}
                      </motion.div>
                    </div>

                    <div className="space-y-2">
                      <label htmlFor="email" className="block text-sm font-medium text-gray-700">
                        Your Email *
                      </label>
                      <motion.div whileFocus={{ scale: 1.01 }} className="relative">
                        <input
                          type="email"
                          id="email"
                          name="email"
                          value={formData.email}
                          onChange={handleChange}
                          onBlur={handleBlur}
                          className={`w-full bg-white border ${
                            errors.email && touched.email ? "border-red-500" : "border-gray-300"
                          } rounded-md px-4 py-3 text-gray-900 placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-[#0072FF]/30 focus:border-[#0072FF]`}
                          placeholder="john@example.com"
                          disabled={isSubmitting || submitStatus === "success"}
                        />
                        {errors.email && touched.email && (
                          <motion.p
                            initial={{ opacity: 0, y: -10 }}
                            animate={{ opacity: 1, y: 0 }}
                            className="text-xs text-red-500 mt-1"
                          >
                            {errors.email}
                          </motion.p>
                        )}
                      </motion.div>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label htmlFor="service" className="block text-sm font-medium text-gray-700">
                      Service You're Interested In
                    </label>
                    <motion.div whileFocus={{ scale: 1.01 }} className="relative">
                      <select
                        id="service"
                        name="service"
                        value={formData.service}
                        onChange={handleChange}
                        onBlur={handleBlur}
                        className="w-full bg-white border border-gray-300 rounded-md px-4 py-3 text-gray-900 focus:outline-none focus:ring-2 focus:ring-[#0072FF]/30 focus:border-[#0072FF]"
                        disabled={isSubmitting || submitStatus === "success"}
                      >
                        <option value="">Select a service</option>
                        {serviceOptions.map((option) => (
                          <option key={option.id} value={option.id}>
                            {option.label}
                          </option>
                        ))}
                      </select>
                    </motion.div>
                  </div>

                  <div className="space-y-2">
                    <label htmlFor="message" className="block text-sm font-medium text-gray-700">
                      Your Message *
                    </label>
                    <motion.div whileFocus={{ scale: 1.01 }} className="relative">
                      <textarea
                        id="message"
                        name="message"
                        value={formData.message}
                        onChange={handleChange}
                        onBlur={handleBlur}
                        rows={5}
                        className={`w-full bg-white border ${
                          errors.message && touched.message ? "border-red-500" : "border-gray-300"
                        } rounded-md px-4 py-3 text-gray-900 placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-[#0072FF]/30 focus:border-[#0072FF]`}
                        placeholder="Tell us about your project..."
                        disabled={isSubmitting || submitStatus === "success"}
                      />
                      {errors.message && touched.message && (
                        <motion.p
                          initial={{ opacity: 0, y: -10 }}
                          animate={{ opacity: 1, y: 0 }}
                          className="text-xs text-red-500 mt-1"
                        >
                          {errors.message}
                        </motion.p>
                      )}
                    </motion.div>
                  </div>

                  <motion.button
                    type="submit"
                    className="bg-[#0072FF] text-white font-medium py-3 px-8 rounded-md hover:bg-[#0058cc] transition-colors flex items-center gap-2 disabled:opacity-70 disabled:cursor-not-allowed"
                    disabled={isSubmitting || submitStatus === "success"}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    {isSubmitting ? (
                      <>
                        <div className="animate-spin rounded-full h-4 w-4 border-2 border-white border-t-transparent"></div>
                        Sending...
                      </>
                    ) : submitStatus === "success" ? (
                      <>
                        <CheckCircle size={16} />
                        Sent!
                      </>
                    ) : (
                      <>
                        <Send size={16} />
                        Send Message
                      </>
                    )}
                  </motion.button>
                </form>
              </div>

              {/* Información de contacto */}
              <div className="w-full mt-8 md:mt-0">
                <div className="bg-gray-50 rounded-lg p-4 md:p-6 h-full">
                  <h3 className={`${bowlbyOne.className} text-lg md:text-xl text-gray-900 mb-4 md:mb-6`}>
                    Contact Information
                  </h3>

                  <div className="space-y-4 md:space-y-6">
                    <motion.div
                      className="flex items-start gap-4"
                      whileHover={{ x: 5 }}
                      onMouseEnter={() => handleMouseEnter("Send Email")}
                      onMouseLeave={handleMouseLeave}
                    >
                      <div className="w-10 h-10 rounded-full bg-[#0072FF]/10 flex items-center justify-center flex-shrink-0">
                        <Mail size={18} className="text-[#0072FF]" />
                      </div>
                      <div>
                        <h4 className="text-gray-900 font-medium">Email</h4>
                        <a href="mailto:info@uglycontent.com" className="text-[#0072FF] hover:underline">
                          info@uglycontent.com
                        </a>
                      </div>
                    </motion.div>

                    <motion.div
                      className="flex items-start gap-4"
                      whileHover={{ x: 5 }}
                      onMouseEnter={() => handleMouseEnter("Call Us")}
                      onMouseLeave={handleMouseLeave}
                    >
                      <div className="w-10 h-10 rounded-full bg-[#0072FF]/10 flex items-center justify-center flex-shrink-0">
                        <Phone size={18} className="text-[#0072FF]" />
                      </div>
                      <div>
                        <h4 className="text-gray-900 font-medium">Phone</h4>
                        <a href="tel:+17868673165" className="text-[#0072FF] hover:underline">
                          +1 786 867-3165
                        </a>
                      </div>
                    </motion.div>

                    <motion.div
                      className="flex items-start gap-4"
                      whileHover={{ x: 5 }}
                      onMouseEnter={() => handleMouseEnter("Visit Us")}
                      onMouseLeave={handleMouseLeave}
                    >
                      <div className="w-10 h-10 rounded-full bg-[#0072FF]/10 flex items-center justify-center flex-shrink-0">
                        <MapPin size={18} className="text-[#0072FF]" />
                      </div>
                      <div>
                        <h4 className="text-gray-900 font-medium">Address</h4>
                        <p className="text-gray-600">
                          6952 Ralston Place Dr.
                          <br />
                          Tampa, FL
                        </p>
                      </div>
                    </motion.div>

                    <motion.div
                      className="flex items-start gap-4"
                      whileHover={{ x: 5 }}
                      onMouseEnter={() => handleMouseEnter("Office Hours")}
                      onMouseLeave={handleMouseLeave}
                    >
                      <div className="w-10 h-10 rounded-full bg-[#0072FF]/10 flex items-center justify-center flex-shrink-0">
                        <Clock size={18} className="text-[#0072FF]" />
                      </div>
                      <div>
                        <h4 className="text-gray-900 font-medium">Office Hours</h4>
                        <p className="text-gray-600">
                          Monday - Friday: 9AM - 6PM
                          <br />
                          Weekend: By appointment
                        </p>
                      </div>
                    </motion.div>

                    <div className="pt-4 border-t border-gray-200">
                      <h4 className="text-gray-900 font-medium mb-3">Follow Us</h4>
                      <div className="flex gap-3">
                        <motion.a
                          href="https://instagram.com/uglycontentt"
                          target="_blank"
                          rel="noopener noreferrer"
                          className="w-10 h-10 rounded-full bg-[#0072FF] flex items-center justify-center text-white hover:bg-[#0058cc] transition-colors"
                          whileHover={{ scale: 1.1, rotate: 5 }}
                          whileTap={{ scale: 0.9 }}
                          onMouseEnter={() => handleMouseEnter("Instagram")}
                          onMouseLeave={handleMouseLeave}
                        >
                          <Instagram size={18} />
                        </motion.a>
                        <motion.a
                          href="https://twitter.com"
                          target="_blank"
                          rel="noopener noreferrer"
                          className="w-10 h-10 rounded-full bg-[#0072FF] flex items-center justify-center text-white hover:bg-[#0058cc] transition-colors"
                          whileHover={{ scale: 1.1, rotate: -5 }}
                          whileTap={{ scale: 0.9 }}
                          onMouseEnter={() => handleMouseEnter("Twitter")}
                          onMouseLeave={handleMouseLeave}
                        >
                          <Twitter size={18} />
                        </motion.a>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        )}

        {activeTab === "chat" && (
          <motion.div
            key="chat"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            className="min-h-[400px]"
          >
            <div className="flex flex-col md:flex-row gap-8">
              {/* Chat interface */}
              <div className="w-full md:w-2/3 bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
                {/* Chat header */}
                <div className="bg-[#25D366] text-white p-4 flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center">
                      <svg viewBox="0 0 32 32" width="20" height="20" fill="white">
                        <path d="M16.004 0h-.008C7.174 0 0 7.176 0 16c0 3.5 1.128 6.744 3.046 9.378l-2 5.977 6.233-1.954C9.91 31.062 12.814 32 16.004 32 24.832 32 32 24.822 32 16S24.832 0 16.004 0z" />
                      </svg>
                    </div>
                    <h5 className="font-bold">WhatsApp Chat</h5>
                  </div>
                  <div>
                    {/* Current time */}
                    <span className="text-sm opacity-80">
                      {currentTime.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}
                    </span>
                  </div>
                </div>

                {/* Chat messages */}
                <div className="p-4 h-[300px] overflow-y-auto">
                  {chatMessages.map((msg, index) => (
                    <div key={index} className={`flex ${msg.type === "user" ? "justify-end" : "justify-start"} mb-4`}>
                      <div
                        className={`max-w-[80%] rounded-lg px-4 py-2 ${
                          msg.type === "user"
                            ? "bg-[#DCF8C6] text-gray-800"
                            : "bg-white text-gray-800 border border-gray-200"
                        }`}
                      >
                        {msg.type === "agent" && msg.text.includes("<a") ? (
                          <div dangerouslySetInnerHTML={{ __html: msg.text }} />
                        ) : (
                          <p>{msg.text}</p>
                        )}
                      </div>
                    </div>
                  ))}
                  <div ref={chatEndRef} /> {/* Reference to scroll to the end */}
                </div>

                {/* Chat input */}
                <form onSubmit={handleChatSubmit} className="p-4 border-t border-gray-200">
                  <div className="flex items-center">
                    <input
                      type="text"
                      placeholder="Type your message..."
                      className="w-full border-none rounded-full px-4 py-2 bg-gray-100 focus:outline-none focus:ring-0"
                      value={chatInput}
                      onChange={(e) => setChatInput(e.target.value)}
                    />
                    <button type="submit" className="ml-3 bg-[#25D366] hover:bg-[#128C7E] text-white rounded-full p-2">
                      <Send size={16} />
                    </button>
                  </div>
                </form>
              </div>

              {/* WhatsApp contact info */}
              <div className="w-full md:w-1/3">
                <div className="bg-gray-50 rounded-lg p-6 h-full">
                  <h3 className={`${bowlbyOne.className} text-xl text-gray-900 mb-6`}>Contact Us on WhatsApp</h3>
                  <p className="text-gray-600 mb-4">
                    Start a conversation on WhatsApp for quick support and personalized assistance.
                  </p>

                  <div className="flex items-center gap-4 mb-4">
                    <div className="w-12 h-12 rounded-full bg-[#25D366]/20 flex items-center justify-center">
                      <svg viewBox="0 0 32 32" width="24" height="24" fill="#25D366">
                        <path d="M16.004 0h-.008C7.174 0 0 7.176 0 16c0 3.5 1.128 6.744 3.046 9.378l-2 5.977 6.233-1.954C9.91 31.062 12.814 32 16.004 32 24.832 32 32 24.822 32 16S24.832 0 16.004 0z" />
                      </svg>
                    </div>
                    <div>
                      <h4 className="font-medium text-gray-900">WhatsApp</h4>
                      <a
                        href="https://wa.me/17868673165"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-[#25D366] hover:underline"
                      >
                        +1 786 867-3165
                      </a>
                    </div>
                  </div>

                  <p className="text-gray-600 mb-6">
                    Our team is available on WhatsApp during business hours for quick responses to your inquiries.
                  </p>

                  <a
                    href="https://wa.me/17868673165"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="bg-[#25D366] text-white px-4 py-2 rounded-md inline-flex items-center gap-2 hover:bg-[#128C7E] transition-colors"
                  >
                    <svg viewBox="0 0 32 32" width="20" height="20" fill="currentColor">
                      <path d="M16.004 0h-.008C7.174 0 0 7.176 0 16c0 3.5 1.128 6.744 3.046 9.378l-2 5.977 6.233-1.954C9.91 31.062 12.814 32 16.004 32 24.832 32 32 24.822 32 16S24.832 0 16.004 0z" />
                    </svg>
                    Chat with Us
                  </a>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
