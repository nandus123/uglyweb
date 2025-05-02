"use client"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { bowlbyOne } from "@/app/fonts"
import Image from "next/image"
import { ArrowRight } from "lucide-react"

interface ServiceItemProps {
  name: string
  index: number
  imageUrl: string
  gifUrl: string
}

// Componente ServiceItem con GIFs implementados de manera simple
const ServiceItem = ({ name, index, imageUrl, gifUrl }: ServiceItemProps) => {
  const [isHovered, setIsHovered] = useState(false)
  const [useGif, setUseGif] = useState(false)

  // Funciones de manejo de eventos ultra simplificadas sin desestructuración
  function handleMouseEnter() {
    setIsHovered(true)
    // Intentar mostrar el GIF después de un pequeño retraso
    setTimeout(() => {
      setUseGif(true)
    }, 100)
  }

  function handleMouseLeave() {
    setIsHovered(false)
    setUseGif(false)
  }

  // Función simple para manejar errores de carga de GIF
  function handleGifError() {
    setUseGif(false)
  }

  return (
    <div className="relative">
      {/* Contenedor principal */}
      <div className="border-t border-gray-700 py-8 md:py-12 relative">
        {/* Número de servicio */}
        <div className="absolute left-0 top-0 -translate-y-1/2 text-gray-400 text-xs opacity-30">
          ({index < 10 ? `0${index}` : index})
        </div>

        {/* Elemento decorativo (no clicable) */}
        <div className="block relative cursor-default" onMouseEnter={handleMouseEnter} onMouseLeave={handleMouseLeave}>
          <h2
            className={`${bowlbyOne.className} text-6xl md:text-8xl transition-colors duration-300 ${
              isHovered ? "text-[#E5FF52]" : "text-white"
            } relative`}
          >
            {name.toUpperCase()}
          </h2>
        </div>

        {/* GIF o imagen estática que aparece al hacer hover */}
        <AnimatePresence>
          {isHovered && (
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.3 }}
              className="absolute left-[65%] md:left-[70%] top-[10%] w-32 h-32 md:w-48 md:h-48 overflow-hidden rounded-full z-30"
            >
              <div className="w-full h-full relative">
                {/* Mostrar GIF o imagen estática según el estado */}
                <Image
                  src={useGif ? gifUrl : imageUrl}
                  alt={name}
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 128px, 192px"
                  onError={handleGifError}
                  priority={true}
                />

                {/* Capa semitransparente */}
                <div className="absolute inset-0 bg-black bg-opacity-30"></div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  )
}

export default function ServicesList() {
  // ===== CONFIGURACIÓN DE SERVICIOS =====
  // Array de servicios con URLs de GIFs
  const services = [
    {
      name: "Strategy",
      imageUrl: "/whiteboard-strategy-session.png", // Cambiar por tu imagen
      gifUrl: "https://media2.giphy.com/media/MRsWGk355jTJXeQfvf/giphy.gif", // Cambiar por tu GIF
    },
    {
      name: "Advertising",
      imageUrl: "/urban-art-billboard.png", // Cambiar por tu imagen
      gifUrl: "https://media0.giphy.com/media/liYA6tyFDT8dy/giphy.gif", // Cambiar por tu GIF
    },
    {
      name: "Motion Design",
      imageUrl: "/3D-Motion-Graphics-Workflow.png", // Cambiar por tu imagen
      gifUrl: "https://media1.giphy.com/media/xVurSXSjNiifP8qLXy/giphy.gif", // Cambiar por tu GIF
    },
    {
      name: "Video Production",
      imageUrl: "/professional-video-studio.png", // Cambiar por tu imagen
      gifUrl: "https://media2.giphy.com/media/So8YCb56TUfmpYYn25/giphy.gif", // Cambiar por tu GIF
    },
    {
      name: "Brand Identity",
      imageUrl: "/brand-identity-sketches.png", // Cambiar por tu imagen
      gifUrl: "https://media0.giphy.com/media/FHuvbm6khfuhPouBr5/giphy.gif", // Cambiar por tu GIF
    },
    {
      name: "Digital Design",
      imageUrl: "/digital-workspace.png", // Cambiar por tu imagen
      gifUrl: "https://media0.giphy.com/media/xT8qBggQgmENSGoMog/giphy.gif", // Cambiar por tu GIF
    },
  ]
  // ===== FIN DE CONFIGURACIÓN DE SERVICIOS =====

  return (
    <div className="w-full pt-0 md:pt-4 pb-24">
      {services.map((service, index) => (
        <ServiceItem
          key={index}
          name={service.name}
          index={index + 1}
          imageUrl={service.imageUrl}
          gifUrl={service.gifUrl}
        />
      ))}
      {/* Línea final */}
      <div className="border-t border-gray-700 mb-16"></div>

      {/* Botón Let's Talk */}
      <div className="flex justify-center mb-32">
        <button
          onClick={() => {
            // Navegar a la sección de contacto
            const contactSection = document.getElementById("contact")
            if (contactSection) {
              contactSection.scrollIntoView({ behavior: "smooth" })
            }
          }}
          className="bg-[#E5FF52] text-black font-bold py-4 px-10 rounded-full flex items-center gap-2 transition-colors shadow-md hover:bg-white text-lg"
        >
          Let's Talk About Your Project <ArrowRight size={20} />
        </button>
      </div>
    </div>
  )
}
