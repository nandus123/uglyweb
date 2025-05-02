"use client"

import { useRouter } from "next/navigation"
import { bowlbyOne } from "@/app/fonts"
import { X } from "lucide-react"
import { Button } from "@/components/ui/button"
import Image from "next/image"
import { useEffect, useState } from "react"

// Datos de ejemplo para las páginas de detalle
const portfolioData = {
  culinary: {
    title: "Culinary Art",
    description: "Showcasing the beauty and artistry of food preparation and presentation.",
    image: "/culinary-art-showcase.png",
    videoUrl: "https://res.cloudinary.com/dnpyhsxgh/video/upload/v1/oemtduuxlp0v85yr01vu",
  },
  fitness: {
    title: "Fitness Promo",
    description: "Dynamic promotional content for fitness brands and wellness programs.",
    image: "/energetic-workout-group.png",
    videoUrl: "https://res.cloudinary.com/dnpyhsxgh/video/upload/v1/gym_wereber_wsmaqx",
  },
  testimonial: {
    title: "Client Testimonials",
    description: "Authentic testimonials that build trust and showcase client satisfaction.",
    image: "/positive-feedback-thumbnail.png",
    videoUrl: "https://res.cloudinary.com/dnpyhsxgh/video/upload/v1/real_testimonials_zt6v4y",
  },
  production: {
    title: "Production",
    description: "Behind-the-scenes look at our creative production process.",
    image: "/behind-the-scenes-production.png",
    videoUrl: "https://res.cloudinary.com/dnpyhsxgh/video/upload/v1/ca0dvncqhqgux6ewqm2e",
  },
  general: {
    title: "Creative Portfolio",
    description: "A collection of our diverse creative work across various industries.",
    image: "/first-frame-abstract.png",
    videoUrl: "https://res.cloudinary.com/dnpyhsxgh/video/upload/v1/gz8sthtwiyhw3r7lfn21",
  },
}

export default function PortfolioDetailPage({ params }: { params: { category: string } }) {
  const router = useRouter()
  const [isLoaded, setIsLoaded] = useState(false)
  const { category } = params

  // Verificar si la categoría existe en nuestros datos
  const categoryData = portfolioData[category as keyof typeof portfolioData] || portfolioData.general

  // Efecto para manejar la carga
  useEffect(() => {
    setIsLoaded(true)
  }, [])

  if (!isLoaded) {
    return <div className="min-h-screen bg-black"></div>
  }

  return (
    <div className="min-h-screen bg-black text-white">
      {/* Header con botón para volver */}
      <div className="fixed top-0 left-0 right-0 bg-black/80 backdrop-blur-sm z-50 p-4">
        <div className="container mx-auto max-w-5xl flex justify-between items-center">
          <h1 className={`${bowlbyOne.className} text-2xl md:text-3xl`}>{categoryData.title}</h1>
          <Button
            variant="ghost"
            size="icon"
            onClick={() => router.push("/")}
            className="rounded-full hover:bg-white/10"
          >
            <X size={24} />
            <span className="sr-only">Volver</span>
          </Button>
        </div>
      </div>

      {/* Contenido principal */}
      <div className="pt-24 pb-16 px-4">
        <div className="container mx-auto max-w-5xl">
          {/* Sección de video o imagen destacada */}
          <div className="aspect-video w-full bg-black/50 rounded-lg overflow-hidden mb-8 relative">
            {category === "culinary" ? (
              <Image
                src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-Ja1fASeVYwgF2SeOsZcB59qm32r1Sb.png"
                alt="Culinary art closeup"
                fill
                className="object-cover"
                priority
              />
            ) : categoryData.videoUrl ? (
              <div className="w-full h-full relative">
                <video
                  src={categoryData.videoUrl}
                  className="w-full h-full object-cover"
                  autoPlay
                  muted
                  loop
                  playsInline
                  controls
                  onError={(e) => {
                    console.error("Video error:", e)
                    // Mostrar imagen de respaldo en caso de error
                    const target = e.target as HTMLVideoElement
                    target.style.display = "none"
                    const img = document.createElement("img")
                    img.src = categoryData.image || "/placeholder.svg"
                    img.alt = categoryData.title
                    img.className = "w-full h-full object-cover"
                    target.parentNode?.appendChild(img)
                  }}
                />
              </div>
            ) : (
              <Image
                src={categoryData.image || "/placeholder.svg"}
                alt={categoryData.title}
                fill
                className="object-cover"
                priority
              />
            )}
          </div>

          {/* Descripción */}
          <div className="max-w-2xl mx-auto text-center">
            <p className="text-lg text-white/80 mb-8">{categoryData.description}</p>
            <p className="text-white/60">
              Esta página está en desarrollo. Pronto mostraremos más detalles sobre nuestro trabajo en{" "}
              {categoryData.title.toLowerCase()}.
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
