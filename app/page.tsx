"use client"

import { useState, useRef, useEffect } from "react"
import DynamicFrameLayout from "@/components/DynamicFrameLayout"
import { bowlbyOne, inter } from "./fonts"
import Image from "next/image"
import { ArrowRight, CheckCircle, Download, FileText, LogIn } from "lucide-react"
import AnimatedHeader from "@/components/AnimatedHeader"
import PromotionBanner from "@/components/PromotionBanner"
import { useMobile } from "@/hooks/use-mobile"
import AnimatedImage from "@/components/AnimatedImage"
import QuoteRequestForm from "@/components/QuoteRequestForm"
import SectionIndicators from "@/components/SectionIndicators"
import ScrollDetector from "@/components/ScrollDetector"
import VendorForm from "@/components/VendorForm"
import VendorLogin from "@/components/VendorLogin"
import ServicesList from "@/components/ServicesList"
import ExitIntentPopup from "@/components/ExitIntentPopup"
import AboutUglyInteractive from "@/components/AboutUglyInteractive"
import InteractiveContactSection from "@/components/InteractiveContactSection"
import MovingTextBanner from "@/components/MovingTextBanner"
import SocialMediaCTA from "@/components/SocialMediaCTA"

/**
 * =====================================================================
 * GUÍA PARA PERSONALIZACIÓN DEL SITIO
 * =====================================================================
 *
 * IMÁGENES:
 * - Logo principal: "/images/logo_ugly_isotipo.png" (usado en el header y footer)
 * - Imágenes de portfolio: En el componente DynamicFrameLayout.tsx
 * - Imágenes de servicios: En el componente ServicesList.tsx
 * - Imágenes de about: En el componente AboutUglyInteractive.tsx
 * - Imágenes de vendors: "/collaborative-content-creation.png" (en VendorsSection)
 *
 * ENLACES:
 * - Enlaces de navegación: En el componente AnimatedHeader.tsx (navItems array)
 * - Enlaces de redes sociales: En el componente InteractiveContactSection.tsx
 * - Enlaces de WhatsApp: En el componente InteractiveContactSection.tsx y ExitIntentPopup.tsx
 *
 * TEXTOS PRINCIPALES:
 * - Textos de la página principal: En este archivo (app/page.tsx)
 * - Textos de servicios: En el componente ServicesList.tsx
 * - Textos de about: En el componente AboutUglyInteractive.tsx
 * - Textos de contacto: En el componente InteractiveContactSection.tsx
 *
 * COLORES:
 * - Paleta de colores principal: En app/globals.css (variables CSS)
 *
 * VIDEOS:
 * - Videos del portfolio: En el componente DynamicFrameLayout.tsx (initialFrames array)
 *
 * =====================================================================
 */

export default function Home() {
  const [headerSize] = useState(0.9) // Reduced from 1.2 (25% reduction)
  const [textSize] = useState(0.8) // 80% is the default size
  const [activeSection, setActiveSection] = useState("showcase")
  const [showFrames, setShowFrames] = useState(false) // Cambiado a false por defecto
  const [autoplayMode, setAutoplayMode] = useState<"all" | "hover">("all")
  const [showBanner, setShowBanner] = useState(false)
  const [showQuoteForm, setShowQuoteForm] = useState(false)
  const [showVendorForm, setShowVendorForm] = useState(false)
  const [showVendorLogin, setShowVendorLogin] = useState(false)
  const { isMobile, isLoaded } = useMobile()
  // Add a new state to track if the mobile menu is open
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  // Estado para controlar si se muestra el botón flotante
  const [showFloatingButton, setShowFloatingButton] = useState(true)

  // Referencia para cada sección
  const sectionRefs = useRef<Record<string, HTMLElement | null>>({})

  // Estado para controlar la transición
  const [isTransitioning, setIsTransitioning] = useState(false)

  // Estado para controlar si el scroll debe ser manejado por el detector
  const [enableScrollDetection, setEnableScrollDetection] = useState(true)

  // Efecto para mostrar el banner después de 2 segundos
  useEffect(() => {
    const timer = setTimeout(() => {
      setShowBanner(true)
    }, 2000)

    return () => clearTimeout(timer)
  }, [])

  // Añadir un indicador visual para el scroll
  const [showScrollIndicator, setShowScrollIndicator] = useState(true)

  // Ocultar el indicador de scroll después de 5 segundos
  useEffect(() => {
    const timer = setTimeout(() => {
      setShowScrollIndicator(false)
    }, 5000)

    return () => clearTimeout(timer)
  }, [])

  // Detectar si es un dispositivo iOS
  const [isIOS, setIsIOS] = useState(false)

  useEffect(() => {
    const checkIOS = () => {
      const userAgent = navigator.userAgent || navigator.vendor || (window as any).opera
      const isIOSDevice = /iphone|ipad|ipod/i.test(userAgent.toLowerCase())
      setIsIOS(isIOSDevice)
    }

    checkIOS()
  }, [])

  // Si no ha cargado aún, mostramos un placeholder para evitar saltos en el layout
  if (!isLoaded) {
    return <div className="min-h-screen bg-vibrant"></div>
  }

  // Calcular el padding-top adicional cuando el banner está visible
  const bannerHeight = showBanner ? "pt-28" : "pt-16"

  // Definir las secciones
  const sections = [
    {
      id: "showcase",
      component: (
        <section
          id="showcase"
          className="min-h-screen pb-12 md:pb-20 px-4 md:px-8 bg-white" // Ajustar padding
          ref={(el) => (sectionRefs.current.showcase = el)}
        >
          <div className={`container mx-auto max-w-5xl h-full ${bannerHeight} transition-all duration-300`}>
            <div className="flex flex-col md:flex-row items-start gap-6 md:gap-8 h-full">
              {" "}
              {/* Reducir gap en móvil */}
              {/* Left Content */}
              <div className="w-full md:w-[260px] flex-shrink-0 flex flex-col justify-between h-full">
                <div className="flex flex-col gap-4 md:gap-6">
                  {" "}
                  {/* Reducir gap en móvil */}
                  {/* Título como texto en lugar de imagen */}
                  <h1
                    className={`${bowlbyOne.className} text-2xl md:text-4xl text-title tracking-tight leading-[130%] mt-6 md:mt-10`} // Reducir tamaño en móvil
                    style={{ fontSize: isMobile ? `${2.5 * headerSize}rem` : `${3 * headerSize}rem` }} // Ajustar tamaño según dispositivo
                  >
                    Content
                    <br />
                    services
                  </h1>
                  {/* Una sola línea azul debajo del título */}
                  <div className="h-px bg-accent w-full" />
                  <div
                    className={`${inter.className} flex flex-col gap-3 md:gap-4 text-body text-sm font-light max-w-[300px]`} // Reducir gap en móvil
                    style={{ fontSize: `${0.875 * textSize}rem` }}
                  >
                    <div className="space-y-3 md:space-y-4">
                      {" "}
                      {/* Reducir espacio en móvil */}
                      <p className="text-dark">
                        At UglyContent, we turn raw ideas into powerful visual stories. We believe real connection comes
                        from authenticity, not perfection. That's why we specialize in creating bold content — podcasts,
                        videos, motion graphics, social media channels — designed to disrupt, engage, and make people
                        feel something real.
                      </p>
                      <p className="text-dark">
                        Our team combines creativity, strategy, and cutting-edge technology to build content that
                        doesn't just follow trends — it sets them. If you want visuals that challenge, inspire, and stay
                        in your audience's mind, you're in the right place.
                      </p>
                      <p className="text-cta font-medium">
                        Ugly is the new beautiful. Let's create something unforgettable.
                      </p>
                      <div className="mt-4 md:mt-6 mb-4 md:mb-6 flex flex-col md:flex-row gap-3 md:gap-4">
                        {" "}
                        {/* Cambiar a columna en móvil */}
                        <button
                          onClick={() => setShowQuoteForm(true)}
                          className="bg-[#0072FF] text-white font-bold py-3 px-8 rounded-md hover:bg-[#0058cc] transition-colors uppercase tracking-wider w-full md:w-auto" // Añadir w-full en móvil
                        >
                          Request a Quote
                        </button>
                      </div>
                      <div className="h-px bg-accent w-full" />
                    </div>
                  </div>
                </div>
              </div>
              {/* Right Content */}
              <div className={`w-full md:flex-grow ${isIOS ? "h-[500px]" : "h-[40vh] md:h-[80vh]"}`}>
                {" "}
                {/* Altura fija para iOS */}
                <DynamicFrameLayout
                  showFrames={showFrames}
                  autoplayMode={autoplayMode}
                  setShowFrames={setShowFrames}
                  setAutoplayMode={setAutoplayMode}
                />
              </div>
            </div>
          </div>
        </section>
      ),
    },
    {
      id: "services",
      component: (
        <section
          id="services"
          className="min-h-[120vh] px-8 bg-black"
          ref={(el) => (sectionRefs.current.services = el)}
        >
          <div className={`container mx-auto max-w-5xl ${bannerHeight} transition-all duration-300`}>
            {/* Nuevo componente de lista de servicios */}
            <ServicesList />
          </div>
        </section>
      ),
    },
    {
      id: "social",
      component: (
        <section id="social" ref={(el) => (sectionRefs.current.social = el)}>
          <SocialMediaCTA />
        </section>
      ),
    },
    {
      id: "about",
      component: (
        <section id="about" className="min-h-screen px-8 bg-black" ref={(el) => (sectionRefs.current.about = el)}>
          <div className={`container mx-auto max-w-5xl ${bannerHeight} transition-all duration-300`}>
            <AboutUglyInteractive />
          </div>
        </section>
      ),
    },
    {
      id: "contact",
      component: (
        <section id="contact" className="min-h-screen flex flex-col" ref={(el) => (sectionRefs.current.contact = el)}>
          {/* Contenido principal de la sección de contacto */}
          <div className="flex-grow px-8 bg-white">
            <div className={`container mx-auto max-w-5xl ${bannerHeight} transition-all duration-300`}>
              <InteractiveContactSection />
            </div>
          </div>

          {/* Footer - Ahora integrado en la sección de contacto */}
          <footer className="py-12 px-8 border-t border-black/10 bg-black text-white">
            <div className="container mx-auto max-w-5xl">
              <div className="flex flex-col md:flex-row justify-between items-center">
                <div className="flex items-center gap-2 mb-6 md:mb-0">
                  <div className="w-6 h-6 relative opacity-80">
                    <Image src="/images/logo_ugly_isotipo.png" alt="Ugly Logo" fill className="object-contain" />
                  </div>
                  <span className={`${bowlbyOne.className} text-base text-footer-text`}>Ugly</span>
                </div>

                <div className="text-footer-text text-sm">
                  &copy; {new Date().getFullYear()} Ugly Studio. All rights reserved.
                </div>
              </div>
            </div>
          </footer>
        </section>
      ),
    },
  ]

  // Función para manejar el cambio de sección desde los indicadores o el menú
  const handleSectionChange = (sectionId: string) => {
    if (isTransitioning) return

    console.log(`Main: Changing to section ${sectionId}`)
    setIsTransitioning(true)

    // Desactivar temporalmente la detección de scroll para evitar conflictos
    setEnableScrollDetection(false)

    // Actualizar el estado de la sección activa
    setActiveSection(sectionId)

    // Intentar cerrar el menú móvil si está abierto
    try {
      const menuButton = document.querySelector("[aria-label='Close menu']") as HTMLButtonElement
      if (menuButton) {
        menuButton.click()
      }
    } catch (e) {
      console.error("Error closing menu:", e)
    }

    // Desplazarse a la sección usando el método más directo posible
    try {
      const sectionElement = document.getElementById(sectionId)
      if (sectionElement) {
        // Usar scrollIntoView con behavior: "smooth" para un scroll suave
        sectionElement.scrollIntoView({ behavior: "smooth", block: "start" })
      }
    } catch (e) {
      console.error("Error scrolling to section:", e)
    }

    // Desbloquear después de un tiempo
    setTimeout(() => {
      setIsTransitioning(false)
      // Reactivar la detección de scroll después de la transición
      setTimeout(() => {
        setEnableScrollDetection(true)
      }, 500)
    }, 1000)
  }

  // Extraer los IDs de las secciones para el detector de scroll
  const sectionIds = sections.map((section) => section.id)

  return (
    <div className={`min-h-screen bg-vibrant ${bowlbyOne.variable} ${inter.variable}`}>
      {/* Detector de scroll para actualizar la sección activa automáticamente */}
      {enableScrollDetection && (
        <ScrollDetector sections={sectionIds} activeSection={activeSection} setActiveSection={handleSectionChange} />
      )}

      {/* Contenedor para ambos headers que se mueven juntos */}
      <div className="fixed top-0 left-0 right-0 z-50 flex flex-col w-full">
        {/* Header 2 (Banner promocional) */}
        <PromotionBanner onClose={() => setShowBanner(false)} isVisible={showBanner} />

        {/* Header 1 (Navegación principal) - Ahora siempre está debajo del banner */}
        <AnimatedHeader
          activeSection={activeSection}
          setActiveSection={handleSectionChange}
          isMobile={isMobile}
          showBanner={showBanner}
          isMobileMenuOpen={isMobileMenuOpen}
          setIsMobileMenuOpen={setIsMobileMenuOpen}
        />
      </div>

      {/* Nuevo componente de indicadores de sección separado */}
      <SectionIndicators
        sections={sections}
        activeSection={activeSection}
        onSectionChange={handleSectionChange}
        isVisible={!isMobileMenuOpen}
      />

      {/* Contenido principal - Ahora renderizamos directamente las secciones en lugar de usar ScrollTransitionLayout */}
      <div className="relative w-full">
        {/* Renderizar la primera sección (showcase) */}
        {sections[0].component}

        {/* Texto en movimiento entre showcase y services */}
        <div className="relative -mt-8 z-10">
          <MovingTextBanner text="UGLYCONTENTSERVICES " />
        </div>

        {/* Renderizar el resto de las secciones */}
        {sections.slice(1).map((section) => (
          <div key={section.id} id={`section-container-${section.id}`}>
            {section.component}
          </div>
        ))}

        {/* Sección de vendors oculta (solo accesible desde el menú) */}
        <div id="section-container-vendors" className="hidden">
          <VendorsSection />
        </div>
      </div>

      {/* Indicador visual de scroll */}
      {showScrollIndicator && (
        <div className="fixed left-1/2 bottom-8 transform -translate-x-1/2 z-50 bg-black/60 px-6 py-3 rounded-full text-white text-sm flex items-center gap-3 opacity-80 pointer-events-none animate-pulse">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M12 5v14"></path>
            <path d="m19 12-7 7-7-7"></path>
          </svg>
          <span>Scroll to navigate</span>
        </div>
      )}

      {/* Formulario de solicitud de presupuesto */}
      <QuoteRequestForm isOpen={showQuoteForm} onClose={() => setShowQuoteForm(false)} />

      {/* Formulario de solicitud para vendedores */}
      <VendorForm isOpen={showVendorForm} onClose={() => setShowVendorForm(false)} />

      {/* Formulario de login para vendedores */}
      <VendorLogin isOpen={showVendorLogin} onClose={() => setShowVendorLogin(false)} />

      {/* Popup de salida */}
      <ExitIntentPopup />
    </div>
  )
}

// Componente de la sección de vendors (oculto en la navegación principal)
const VendorsSection = () => (
  <section id="vendors" className="min-h-screen px-8 bg-white">
    <div className="container mx-auto max-w-5xl pt-16 transition-all duration-300">
      <h2 className={`${bowlbyOne.className} text-3xl md:text-4xl text-title tracking-tight mb-8`}>Become a Vendor</h2>

      <div className="flex flex-col md:flex-row gap-16">
        <div className="w-full md:w-1/2">
          <div className="space-y-6">
            <p className="text-dark">
              Join our network of creative vendors and expand your business opportunities. We're always looking for
              talented professionals to collaborate with on various projects.
            </p>

            <h3 className={`${bowlbyOne.className} text-xl text-title tracking-tight`}>Why Partner With Us?</h3>

            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <div className="mt-1 flex-shrink-0">
                  <CheckCircle size={20} className="text-cta" />
                </div>
                <div>
                  <h4 className="font-medium text-dark">Consistent Work Opportunities</h4>
                  <p className="text-dark/80 text-sm">Access to our growing client base and regular project flow.</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="mt-1 flex-shrink-0">
                  <CheckCircle size={20} className="text-cta" />
                </div>
                <div>
                  <h4 className="font-medium text-dark">Fair Compensation</h4>
                  <p className="text-dark/80 text-sm">Competitive rates and timely payments for all collaborations.</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="mt-1 flex-shrink-0">
                  <CheckCircle size={20} className="text-cta" />
                </div>
                <div>
                  <h4 className="font-medium text-dark">Professional Growth</h4>
                  <p className="text-dark/80 text-sm">
                    Work on diverse, challenging projects that expand your portfolio.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="mt-1 flex-shrink-0">
                  <CheckCircle size={20} className="text-cta" />
                </div>
                <div>
                  <h4 className="font-medium text-dark">Creative Freedom</h4>
                  <p className="text-dark/80 text-sm">We value your unique perspective and creative input.</p>
                </div>
              </div>
            </div>

            <h3 className={`${bowlbyOne.className} text-xl text-title tracking-tight mt-8`}>Vendor Resources</h3>

            <div className="space-y-4">
              <div className="flex items-center gap-3 p-4 border border-black/10 rounded-lg hover:bg-gray-50 transition-colors">
                <Download size={24} className="text-cta" />
                <div>
                  <h4 className="font-medium text-dark">Vendor Guidelines</h4>
                  <p className="text-dark/80 text-sm">Download our comprehensive vendor guidelines.</p>
                </div>
              </div>

              <div className="flex items-center gap-3 p-4 border border-black/10 rounded-lg hover:bg-gray-50 transition-colors">
                <FileText size={24} className="text-cta" />
                <div>
                  <h4 className="font-medium text-dark">Contract Template</h4>
                  <p className="text-dark/80 text-sm">Review our standard vendor contract template.</p>
                </div>
              </div>
            </div>

            <div className="mt-8 flex gap-4">
              <button className="bg-cta text-white font-bold py-3 px-8 rounded-md hover:bg-[#0058cc] transition-colors shadow-md flex items-center gap-2">
                Apply as Vendor <ArrowRight size={16} />
              </button>

              <button className="bg-white text-cta font-bold py-3 px-8 rounded-md border-2 border-cta hover:bg-cta/5 transition-colors shadow-md flex items-center gap-2">
                <LogIn size={16} /> Log In
              </button>
            </div>
          </div>
        </div>

        <div className="w-full md:w-1/2">
          <div className="rounded-lg overflow-hidden h-[300px] md:h-[400px] relative mb-8">
            <AnimatedImage
              src="/collaborative-content-creation.png"
              alt="Vendor collaboration"
              fill
              className="object-cover"
            />
          </div>

          <div className="bg-gray-50 p-6 rounded-lg border border-black/10">
            <h3 className={`${bowlbyOne.className} text-xl text-title tracking-tight mb-4`}>Vendor Categories</h3>

            <div className="grid grid-cols-2 gap-4">
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-cta"></div>
                <span className="text-dark">Photographers</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-cta"></div>
                <span className="text-dark">Videographers</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-cta"></div>
                <span className="text-dark">Motion Designers</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-cta"></div>
                <span className="text-dark">Graphic Designers</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-cta"></div>
                <span className="text-dark">3D Artists</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-cta"></div>
                <span className="text-dark">Sound Engineers</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-cta"></div>
                <span className="text-dark">Copywriters</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-cta"></div>
                <span className="text-dark">Art Directors</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
)
