"use client"

import { useState, useEffect, useRef } from "react"
import { createPortal } from "react-dom"
import { X, MessageCircle, ArrowRight } from "lucide-react"
import { bowlbyOne } from "@/app/fonts"
import Image from "next/image"

export default function ExitIntentPopup() {
  const [showPopup, setShowPopup] = useState(false)
  const [showCount, setShowCount] = useState(0)
  const MAX_SHOWS = 3 // Número máximo de veces que se mostrará el popup
  const [portalElement, setPortalElement] = useState<HTMLElement | null>(null)
  const popupRef = useRef<HTMLDivElement>(null)
  const timerRef = useRef<NodeJS.Timeout | null>(null)
  const [email, setEmail] = useState("")
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitStatus, setSubmitStatus] = useState<"idle" | "success" | "error">("idle")

  // Crear el elemento del portal cuando el componente se monta
  useEffect(() => {
    // Verificar cuántas veces se ha mostrado el popup en esta sesión
    const popupShowCount = localStorage.getItem("exitPopupShowCount")
    if (popupShowCount) {
      setShowCount(Number.parseInt(popupShowCount, 10))
    }

    // Crear un div para el portal fuera del árbol DOM normal
    const portalEl = document.createElement("div")
    portalEl.id = "exit-intent-portal"
    document.body.appendChild(portalEl)
    setPortalElement(portalEl)

    // Limpiar el portal cuando el componente se desmonta
    return () => {
      if (portalEl && document.body.contains(portalEl)) {
        document.body.removeChild(portalEl)
      }
      if (timerRef.current) {
        clearTimeout(timerRef.current)
      }
    }
  }, [])

  // Configurar los detectores de salida
  useEffect(() => {
    if (showCount >= MAX_SHOWS) return

    // Función para detectar cuando el mouse se acerca a los últimos 5 píxeles del borde superior
    const handleMouseMove = (e: MouseEvent) => {
      // Activar SOLO si el cursor está en los últimos 5 píxeles del borde superior
      if (e.clientY <= 5) {
        console.log("Mouse in top 5 pixels", { y: e.clientY })
        if (showCount < MAX_SHOWS && !showPopup) {
          setShowPopup(true)
          const newCount = showCount + 1
          setShowCount(newCount)
          localStorage.setItem("exitPopupShowCount", newCount.toString())
        }
      }
    }

    // Función para detectar cuando el mouse sale de la ventana por arriba
    const handleMouseLeave = (e: MouseEvent) => {
      // Verificar si el mouse sale por el borde superior
      if (e.clientY <= 0) {
        console.log("Mouse leaving through top edge", { y: e.clientY })
        if (showCount < MAX_SHOWS && !showPopup) {
          setShowPopup(true)
          const newCount = showCount + 1
          setShowCount(newCount)
          localStorage.setItem("exitPopupShowCount", newCount.toString())
        }
      }
    }

    // Esperar un tiempo antes de activar la detección
    timerRef.current = setTimeout(() => {
      document.addEventListener("mouseleave", handleMouseLeave)
      document.addEventListener("mousemove", handleMouseMove)

      // Añadir un log para confirmar que los detectores están activos
      console.log("Exit intent detection activated", { currentShowCount: showCount, maxShows: MAX_SHOWS })
    }, 3000)

    return () => {
      document.removeEventListener("mouseleave", handleMouseLeave)
      document.removeEventListener("mousemove", handleMouseMove)
      if (timerRef.current) {
        clearTimeout(timerRef.current)
      }
    }
  }, [showCount, showPopup])

  const handleClose = () => {
    setShowPopup(false)
  }

  const handleWhatsAppClick = async () => {
    if (!email || !email.includes("@") || !email.includes(".")) {
      alert("Por favor, introduce un correo electrónico válido")
      return
    }

    setIsSubmitting(true)

    try {
      // Enviar el correo electrónico al backend
      const formData = new FormData()
      formData.append("email", email)
      formData.append("source", "popup_discount")
      formData.append("discount", "20%")

      // Opción 1: Enviar a un script PHP en tu hosting de GoDaddy
      try {
        const response = await fetch("/discount-signup.php", {
          method: "POST",
          body: formData,
        })

        // Si hay un error con el backend, continuamos con WhatsApp de todos modos
        console.log("Backend response:", response)
      } catch (error) {
        console.error("Error sending email to backend:", error)
      }

      // Opción 2: También puedes usar servicios como EmailJS si lo prefieres
      // Descomentar si usas EmailJS:
      /*
      try {
        await emailjs.send(
          'tu_service_id',
          'tu_template_id',
          { email: email, source: 'popup_discount', discount: '20%' },
          'tu_user_id'
        );
      } catch (error) {
        console.error("Error sending email via EmailJS:", error);
      }
      */

      // Independientemente del resultado del envío de correo, redirigimos a WhatsApp
      const phoneNumber = "+17868673165"
      const message = encodeURIComponent(
        `Hola! Vi la oferta del 20% de descuento en la web y me interesa. Mi correo es: ${email}`,
      )
      window.open(`https://wa.me/${phoneNumber}?text=${message}`, "_blank")

      setSubmitStatus("success")
      setTimeout(() => {
        handleClose()
      }, 1000)
    } catch (error) {
      console.error("Error in discount signup:", error)
      setSubmitStatus("error")
    } finally {
      setIsSubmitting(false)
    }
  }

  // Si no tenemos el elemento del portal o no debemos mostrar el popup, no renderizamos nada
  if (!portalElement || !showPopup) return null

  // Renderizar el popup en el portal
  return createPortal(
    <div
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        width: "100vw",
        height: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        backgroundColor: "rgba(0, 0, 0, 0.7)",
        zIndex: 99999,
      }}
      onClick={handleClose}
    >
      <div
        ref={popupRef}
        style={{
          position: "relative",
          backgroundColor: "white",
          borderRadius: "12px",
          padding: "24px",
          maxWidth: "450px",
          width: "90%",
          maxHeight: "90vh",
          overflow: "auto",
          boxShadow: "0 25px 50px -12px rgba(0, 0, 0, 0.25)",
        }}
        onClick={(e) => e.stopPropagation()} // Evitar que se cierre al hacer clic en el popup
      >
        {/* Botón de cerrar */}
        <button
          onClick={handleClose}
          style={{
            position: "absolute",
            top: "16px",
            right: "16px",
            background: "none",
            border: "none",
            cursor: "pointer",
            color: "#6b7280",
          }}
        >
          <X size={24} />
        </button>

        <div style={{ display: "flex", flexDirection: "column", alignItems: "center", textAlign: "center" }}>
          {/* GIF animado */}
          <div style={{ position: "relative", width: "96px", height: "96px", marginBottom: "8px" }}>
            <Image
              src="https://media4.giphy.com/media/v1.Y2lkPTc5MGI3NjExc3NwMXFhZzR2ZzhoNXZsbHVzejY4MTBrMGVvNjcweDVwaHQwamNpZiZlcD12MV9pbnRlcm5hbF9naWZfYnlfaWQmY3Q9Zw/NRSOrrbnOU5wt3Nx6m/giphy.gif"
              alt="Mano saludando"
              fill
              className="object-contain"
            />
          </div>

          {/* Título */}
          <h2
            className={`${bowlbyOne.className}`}
            style={{ fontSize: "1.875rem", color: "black", marginBottom: "1rem" }}
          >
            ¡No te vayas!
          </h2>

          {/* Imagen decorativa */}
          <div style={{ position: "relative", width: "100%", height: "128px", marginBottom: "16px" }}>
            <Image src="/colorful-20-percent-off.png" alt="Oferta especial" fill className="object-contain" />
          </div>

          {/* Mensaje */}
          <p style={{ color: "#374151", marginBottom: "16px" }}>
            Queremos ofrecerte una <span style={{ fontWeight: "bold", color: "#0072FF" }}>oferta especial</span>. Si nos
            escribes al WhatsApp ahora, te damos un{" "}
            <span style={{ fontWeight: "bold", color: "#0072FF", fontSize: "1.125rem" }}>20% de descuento</span> en tu
            primer trabajo.
          </p>

          {/* Campo de correo electrónico */}
          <div style={{ marginBottom: "16px", width: "100%" }}>
            <label
              htmlFor="discount-email"
              style={{ display: "block", marginBottom: "6px", fontSize: "14px", color: "#4B5563" }}
            >
              Déjanos tu correo para enviarte el cupón de descuento:
            </label>
            <input
              id="discount-email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="tu@email.com"
              style={{
                width: "100%",
                padding: "10px 12px",
                borderRadius: "6px",
                border: "1px solid #D1D5DB",
                fontSize: "14px",
              }}
              required
            />
          </div>

          <p style={{ color: "#374151", marginBottom: "16px" }}>
            Queremos que seas nuestro cliente y amigo. ¡No dejes pasar esta oportunidad!
          </p>

          {/* Botones de acción */}
          <div style={{ display: "flex", flexDirection: "column", gap: "12px", width: "100%" }}>
            {/* Botón de WhatsApp */}
            <button
              onClick={handleWhatsAppClick}
              disabled={isSubmitting}
              style={{
                backgroundColor: "#25D366",
                color: "white",
                fontWeight: "bold",
                padding: "12px 24px",
                borderRadius: "9999px",
                display: "flex",
                alignItems: "center",
                gap: "8px",
                justifyContent: "center",
                width: "100%",
                border: "none",
                cursor: isSubmitting ? "wait" : "pointer",
                boxShadow: "0 4px 6px -1px rgba(0, 0, 0, 0.1)",
                opacity: isSubmitting ? 0.7 : 1,
              }}
            >
              {isSubmitting ? (
                <>
                  <div
                    style={{
                      width: "16px",
                      height: "16px",
                      border: "2px solid white",
                      borderTopColor: "transparent",
                      borderRadius: "50%",
                      animation: "spin 1s linear infinite",
                    }}
                  ></div>
                  Procesando...
                </>
              ) : (
                <>
                  <MessageCircle size={20} />
                  Obtener 20% de descuento
                  <ArrowRight size={16} />
                </>
              )}
            </button>
          </div>

          {/* Mensaje de estado */}
          {submitStatus === "success" && (
            <div
              style={{
                marginTop: "12px",
                padding: "8px",
                backgroundColor: "#ECFDF5",
                borderRadius: "6px",
                color: "#065F46",
                fontSize: "14px",
              }}
            >
              ¡Gracias! Te hemos enviado el cupón de descuento.
            </div>
          )}

          {submitStatus === "error" && (
            <div
              style={{
                marginTop: "12px",
                padding: "8px",
                backgroundColor: "#FEF2F2",
                borderRadius: "6px",
                color: "#B91C1C",
                fontSize: "14px",
              }}
            >
              Hubo un problema al procesar tu solicitud. Por favor, intenta de nuevo.
            </div>
          )}

          {/* Texto pequeño */}
          <p style={{ fontSize: "0.75rem", color: "#6b7280", marginTop: "16px" }}>
            *Oferta válida solo para nuevos clientes. Descuento aplicable en tu primer proyecto.
          </p>
        </div>
      </div>
    </div>,
    portalElement,
  )
}

/**
 * =====================================================================
 * CONFIGURACIÓN DEL POPUP DE SALIDA
 * =====================================================================
 *
 * WHATSAPP:
 * - Número de WhatsApp: +17868673165 (buscar "phoneNumber" para cambiar)
 * - Mensaje predeterminado: Se construye con el email del usuario
 *
 * IMÁGENES:
 * - GIF animado: "https://media4.giphy.com/media/v1.Y2lkPTc5MGI3NjExc3NwMXFhZzR2ZzhoNXZsbHVzejY4MTBrMGVvNjcweDVwaHQwamNpZiZlcD12MV9pbnRlcm5hbF9naWZfYnlfaWQmY3Q9Zw/NRSOrrbnOU5wt3Nx6m/giphy.gif"
 * - Imagen de descuento: "/colorful-20-percent-off.png"
 *
 * TEXTOS:
 * - Título: "¡No te vayas!"
 * - Oferta: "20% de descuento"
 * - Mensaje: Personaliza el texto del popup según tus necesidades
 *
 * BACKEND:
 * - El formulario envía datos a "/discount-signup.php" - Asegúrate de tener este archivo en tu servidor
 *
 * =====================================================================
 */
