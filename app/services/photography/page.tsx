"use client"

import { useState, useEffect } from "react"
import Image from "next/image"
import Link from "next/link"
import { motion, AnimatePresence } from "framer-motion"
import { X, ArrowLeft, ArrowRight, ChevronLeft, Menu } from "lucide-react"
import ContactForm from "@/components/ContactForm"
import { bowlbyOne, inter } from "@/app/fonts"

export default function PhotographyService() {
  const [activeCategory, setActiveCategory] = useState("all")
  const [selectedImage, setSelectedImage] = useState<number | null>(null)
  const [isLoaded, setIsLoaded] = useState(false)
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [showContactForm, setShowContactForm] = useState(false)

  useEffect(() => {
    setIsLoaded(true)

    // Bloquear scroll cuando el lightbox o el formulario de contacto está abierto
    if (selectedImage !== null || showContactForm) {
      document.body.style.overflow = "hidden"
    } else {
      document.body.style.overflow = "auto"
    }

    return () => {
      document.body.style.overflow = "auto"
    }
  }, [selectedImage, showContactForm])

  // Manejar teclas para navegación en lightbox
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (selectedImage === null) return

      if (e.key === "Escape") {
        setSelectedImage(null)
      } else if (e.key === "ArrowRight") {
        setSelectedImage((prev) => (prev === null ? null : prev === filteredImages.length - 1 ? 0 : prev + 1))
      } else if (e.key === "ArrowLeft") {
        setSelectedImage((prev) => (prev === null ? null : prev === 0 ? filteredImages.length - 1 : prev - 1))
      }
    }

    window.addEventListener("keydown", handleKeyDown)
    return () => window.removeEventListener("keydown", handleKeyDown)
  }, [selectedImage])

  // Categorías y sus imágenes
  const categories = [
    {
      id: "all",
      title: "All",
    },
    {
      id: "events",
      title: "Events",
    },
    {
      id: "birthdays",
      title: "Birthdays",
    },
    {
      id: "product",
      title: "Product",
    },
    {
      id: "fashion",
      title: "Fashion",
    },
    {
      id: "contact",
      title: "Contact",
    },
  ]

  // Todas las imágenes
  const allImages = [
    {
      src: "/people-example-3.jpg",
      alt: "Family portrait",
      category: "events",
      aspectRatio: "4/3",
    },
    {
      src: "/serene-woman-portrait.png",
      alt: "Portrait",
      category: "fashion",
      aspectRatio: "3/4",
    },
    {
      src: "/networking-success.png",
      alt: "Event",
      category: "events",
      aspectRatio: "16/9",
    },
    {
      src: "/modern-muse.png",
      alt: "Fashion",
      category: "fashion",
      aspectRatio: "3/4",
    },
    {
      src: "/confident-executive.png",
      alt: "Corporate",
      category: "events",
      aspectRatio: "1/1",
    },
    {
      src: "/elegant-timepiece.png",
      alt: "Product",
      category: "product",
      aspectRatio: "4/3",
    },
    {
      src: "/vibrant-pasta-dish.png",
      alt: "Food",
      category: "product",
      aspectRatio: "16/9",
    },
    {
      src: "/delicate-gold-hoops.png",
      alt: "Jewelry",
      category: "product",
      aspectRatio: "1/1",
    },
  ]

  // Filtrar imágenes por categoría
  const filteredImages =
    activeCategory === "all" ? allImages : allImages.filter((img) => img.category === activeCategory)

  // Manejar la navegación de categorías
  const handleCategoryClick = (categoryId: string) => {
    if (categoryId === "contact") {
      // Mostrar el formulario de contacto en lugar de redirigir
      setShowContactForm(true)
    } else {
      setActiveCategory(categoryId)
    }
    setIsMenuOpen(false)
  }

  return (
    <div className="min-h-screen bg-white">
      {/* Header extremadamente simple */}
      <header className="fixed top-0 left-0 right-0 z-30 py-6 px-4 bg-white w-full overflow-x-hidden">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          {/* Solo el icono */}
          <div className="flex items-center">
            <Link href="/" className="relative w-8 h-8">
              <Image src="/images/logo_ugly_isotipo.png" alt="Logo" fill className="object-contain" />
            </Link>

            {/* Botón para regresar a la web principal - MOVIDO AQUÍ */}
            <Link
              href="/"
              className={`ml-4 inline-flex items-center px-2 py-1 bg-[#0072FF] text-white hover:bg-[#0058cc] transition-colors text-xs ${inter.className}`}
            >
              <ChevronLeft size={14} className="mr-1" />
              <span>Back</span>
            </Link>
          </div>

          {/* Menú hamburguesa para versión web con color más visible */}
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="p-2 rounded-md hover:bg-gray-100 transition-colors border border-gray-300"
            aria-label={isMenuOpen ? "Close menu" : "Open menu"}
          >
            {isMenuOpen ? (
              <X size={24} className="text-black" />
            ) : (
              <Menu size={24} className="text-black" strokeWidth={2.5} />
            )}
          </button>
        </div>
      </header>

      {/* Menú desplegable */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed top-[72px] left-0 right-0 bg-white shadow-md z-20 py-4 px-4"
          >
            <div className="max-w-7xl mx-auto flex flex-col sm:flex-row sm:flex-wrap justify-center gap-4">
              {categories.map((category) => (
                <button
                  key={category.id}
                  onClick={() => handleCategoryClick(category.id)}
                  className={`text-sm py-2 px-4 transition-colors ${inter.className} ${
                    activeCategory === category.id && category.id !== "contact"
                      ? "bg-[#0072FF] text-white"
                      : "text-gray-600 hover:bg-gray-100"
                  }`}
                >
                  {category.title}
                </button>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Galería con imágenes juntas y scroll vertical */}
      <section className={`pt-24 pb-16 px-[5px] max-w-full overflow-x-hidden ${inter.className}`}>
        <div className="max-w-7xl mx-auto px-2">
          <div className="columns-1 md:columns-2 lg:columns-3 gap-[5px] space-y-[5px]">
            {filteredImages.map((image, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0 }}
                animate={{ opacity: isLoaded ? 1 : 0 }}
                transition={{ duration: 0.5, delay: index * 0.05 }}
                className="cursor-pointer break-inside-avoid w-full"
                onClick={() => setSelectedImage(index)}
              >
                <div className="relative w-full" style={{ aspectRatio: image.aspectRatio }}>
                  <Image
                    src={image.src || "/placeholder.svg"}
                    alt={image.alt}
                    fill
                    className="object-cover hover:opacity-90 transition-opacity duration-300"
                  />
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer minimalista */}
      <footer className={`py-6 px-6 ${inter.className}`}>
        <div className="max-w-7xl mx-auto text-center">
          <p className="text-xs text-gray-400">© {new Date().getFullYear()} Ugly Content</p>
        </div>
      </footer>

      {/* Modal de formulario de contacto */}
      <AnimatePresence>
        {showContactForm && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 bg-black/70 z-50 flex items-center justify-center p-4"
            onClick={() => setShowContactForm(false)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.3 }}
              className={`bg-white rounded-lg p-6 w-full max-w-md max-h-[90vh] overflow-y-auto ${inter.className}`}
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex justify-between items-center mb-6">
                <h2 className={`text-xl ${bowlbyOne.className}`}>Contact Us</h2>
                <button
                  onClick={() => setShowContactForm(false)}
                  className="p-1 rounded-full hover:bg-gray-100"
                  aria-label="Close contact form"
                >
                  <X size={20} />
                </button>
              </div>
              <ContactForm />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Image Lightbox a pantalla completa */}
      <AnimatePresence>
        {selectedImage !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 bg-black z-50 flex items-center justify-center"
            onClick={() => setSelectedImage(null)}
          >
            {/* Controles de navegación */}
            <button
              className="absolute top-1/2 left-4 transform -translate-y-1/2 text-white/70 hover:text-white z-10 p-2"
              onClick={(e) => {
                e.stopPropagation()
                setSelectedImage((prev) => (prev === null ? null : prev === 0 ? filteredImages.length - 1 : prev - 1))
              }}
            >
              <ArrowLeft className="w-6 h-6" />
            </button>

            <button
              className="absolute top-1/2 right-4 transform -translate-y-1/2 text-white/70 hover:text-white z-10 p-2"
              onClick={(e) => {
                e.stopPropagation()
                setSelectedImage((prev) => (prev === null ? null : prev === filteredImages.length - 1 ? 0 : prev + 1))
              }}
            >
              <ArrowRight className="w-6 h-6" />
            </button>

            <button
              className="absolute top-6 right-6 text-white/70 hover:text-white z-10"
              onClick={() => setSelectedImage(null)}
            >
              <X className="w-6 h-6" />
            </button>

            {/* Imagen a pantalla completa */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.3 }}
              className="w-full h-full flex items-center justify-center"
              onClick={(e) => e.stopPropagation()}
            >
              {selectedImage !== null && (
                <div className="relative w-full h-full">
                  <Image
                    src={filteredImages[selectedImage].src || "/placeholder.svg"}
                    alt={filteredImages[selectedImage].alt}
                    fill
                    className="object-contain"
                    sizes="100vw"
                    priority
                  />
                </div>
              )}
            </motion.div>

            {/* Botón para regresar a la web principal en el lightbox (también reducido) */}
            <Link
              href="/"
              className={`absolute bottom-6 left-6 flex items-center justify-center bg-[#0072FF] hover:bg-[#0058cc] px-2 py-1 text-white transition-colors text-xs ${inter.className}`}
              onClick={(e) => e.stopPropagation()}
            >
              <ChevronLeft size={14} className="mr-1" />
              <span>Back to main website</span>
            </Link>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
