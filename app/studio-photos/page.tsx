"use client"

import { useState, useEffect } from "react"
import Image from "next/image"
import { motion, AnimatePresence } from "framer-motion"
import { bowlbyOne } from "@/app/fonts"
import { X, ChevronLeft, ChevronRight } from "lucide-react"
import Link from "next/link"
import Preloader from "@/components/Preloader"

// Datos de ejemplo para las fotos de estudio
const studioPhotos = [
  {
    id: "photo1",
    src: "/serene-woman-portrait.png",
    alt: "Retrato profesional en estudio",
    title: "Retratos Profesionales",
    category: "corporate",
  },
  {
    id: "photo2",
    src: "/modern-muse.png",
    alt: "Fotografía de moda en estudio",
    title: "Moda y Estilo",
    category: "fashion",
  },
  {
    id: "photo3",
    src: "/elegant-timepiece.png",
    alt: "Fotografía de producto",
    title: "Productos Premium",
    category: "product",
  },
  {
    id: "photo4",
    src: "/placeholder.svg?key=he4us",
    alt: "Retrato familiar en estudio",
    title: "Retratos Familiares",
    category: "family",
  },
  {
    id: "photo5",
    src: "/people-example-3.jpg",
    alt: "Retrato artístico en blanco y negro",
    title: "Arte en Blanco y Negro",
    category: "artistic",
  },
  {
    id: "photo6",
    src: "/confident-executive.png",
    alt: "Headshot corporativo",
    title: "Headshots Ejecutivos",
    category: "corporate",
  },
  {
    id: "photo7",
    src: "/placeholder.svg?height=1200&width=800&query=beauty photography closeup of woman face with perfect makeup",
    alt: "Fotografía de belleza",
    title: "Belleza y Maquillaje",
    category: "beauty",
  },
  {
    id: "photo8",
    src: "/placeholder.svg?height=1200&width=800&query=creative portrait with colored gels and artistic lighting",
    alt: "Retrato creativo con iluminación artística",
    title: "Iluminación Creativa",
    category: "artistic",
  },
]

// Categorías para filtrar
const categories = [
  { id: "all", name: "Todos" },
  { id: "corporate", name: "Corporativo" },
  { id: "fashion", name: "Moda" },
  { id: "product", name: "Productos" },
  { id: "family", name: "Familia" },
  { id: "artistic", name: "Artístico" },
  { id: "beauty", name: "Belleza" },
]

export default function StudioPhotosPage() {
  const [selectedPhoto, setSelectedPhoto] = useState<(typeof studioPhotos)[0] | null>(null)
  const [selectedCategory, setSelectedCategory] = useState("all")
  const [isLoading, setIsLoading] = useState(true)

  // Filtrar fotos por categoría
  const filteredPhotos =
    selectedCategory === "all" ? studioPhotos : studioPhotos.filter((photo) => photo.category === selectedCategory)

  // Simular carga de imágenes
  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false)
    }, 1500)

    return () => clearTimeout(timer)
  }, [])

  // Función para navegar entre fotos en el lightbox
  const navigatePhoto = (direction: "next" | "prev") => {
    if (!selectedPhoto) return

    const currentIndex = filteredPhotos.findIndex((photo) => photo.id === selectedPhoto.id)
    let newIndex

    if (direction === "next") {
      newIndex = (currentIndex + 1) % filteredPhotos.length
    } else {
      newIndex = (currentIndex - 1 + filteredPhotos.length) % filteredPhotos.length
    }

    setSelectedPhoto(filteredPhotos[newIndex])
  }

  // Manejar teclas para navegación
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (selectedPhoto) {
        if (e.key === "ArrowRight") navigatePhoto("next")
        if (e.key === "ArrowLeft") navigatePhoto("prev")
        if (e.key === "Escape") setSelectedPhoto(null)
      }
    }

    window.addEventListener("keydown", handleKeyDown)
    return () => window.removeEventListener("keydown", handleKeyDown)
  }, [selectedPhoto, filteredPhotos])

  return (
    <div className="min-h-screen bg-white text-black">
      {/* Preloader */}
      <Preloader />

      {/* Header */}
      <header className="pt-24 pb-8 px-4 md:px-8">
        <div className="max-w-7xl mx-auto">
          <Link href="/" className="inline-flex items-center text-black mb-8 hover:opacity-70 transition-opacity">
            <ChevronLeft size={20} />
            <span>Volver al inicio</span>
          </Link>

          <h1 className={`${bowlbyOne.className} text-4xl md:text-5xl lg:text-6xl mb-4`}>Fotografía de Estudio</h1>
          <p className="text-lg md:text-xl text-gray-600 max-w-3xl">
            Capturamos la esencia de cada sujeto con iluminación profesional y técnicas avanzadas para crear imágenes
            impecables que destacan por su claridad y calidad excepcional.
          </p>
        </div>
      </header>

      {/* Filtros de categoría */}
      <div className="px-4 md:px-8 mb-8">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-wrap gap-2 md:gap-4">
            {categories.map((category) => (
              <button
                key={category.id}
                onClick={() => setSelectedCategory(category.id)}
                className={`px-4 py-2 rounded-full text-sm md:text-base transition-all ${
                  selectedCategory === category.id
                    ? "bg-black text-white"
                    : "bg-gray-100 text-gray-800 hover:bg-gray-200"
                }`}
              >
                {category.name}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Galería de fotos */}
      <div className="px-4 md:px-8 pb-16">
        <div className="max-w-7xl mx-auto">
          <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
            <AnimatePresence>
              {filteredPhotos.map((photo) => (
                <motion.div
                  key={photo.id}
                  layout
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.5 }}
                  className="aspect-[3/4] relative group cursor-pointer"
                  onClick={() => setSelectedPhoto(photo)}
                >
                  <div className="absolute inset-0 bg-black/5 group-hover:bg-black/0 transition-colors duration-300 z-10"></div>
                  <Image
                    src={photo.src || "/placeholder.svg"}
                    alt={photo.alt}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                  />
                  <div className="absolute bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-20">
                    <h3 className={`${bowlbyOne.className} text-white text-xl`}>{photo.title}</h3>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        </div>
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {selectedPhoto && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/95 z-50 flex items-center justify-center p-4 md:p-8"
            onClick={() => setSelectedPhoto(null)}
          >
            <button
              className="absolute top-4 right-4 md:top-8 md:right-8 text-white hover:text-gray-300 transition-colors"
              onClick={(e) => {
                e.stopPropagation()
                setSelectedPhoto(null)
              }}
            >
              <X size={32} />
              <span className="sr-only">Cerrar</span>
            </button>

            <button
              className="absolute left-4 md:left-8 top-1/2 -translate-y-1/2 text-white hover:text-gray-300 transition-colors"
              onClick={(e) => {
                e.stopPropagation()
                navigatePhoto("prev")
              }}
            >
              <ChevronLeft size={40} />
              <span className="sr-only">Anterior</span>
            </button>

            <button
              className="absolute right-4 md:right-8 top-1/2 -translate-y-1/2 text-white hover:text-gray-300 transition-colors"
              onClick={(e) => {
                e.stopPropagation()
                navigatePhoto("next")
              }}
            >
              <ChevronRight size={40} />
              <span className="sr-only">Siguiente</span>
            </button>

            <div className="relative w-full max-w-5xl max-h-[80vh] aspect-[3/4] md:aspect-auto">
              <Image
                src={selectedPhoto.src || "/placeholder.svg"}
                alt={selectedPhoto.alt}
                fill
                sizes="100vw"
                className="object-contain"
                priority
              />
            </div>

            <div className="absolute bottom-8 left-0 right-0 text-center">
              <h3 className={`${bowlbyOne.className} text-white text-xl md:text-2xl`}>{selectedPhoto.title}</h3>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
