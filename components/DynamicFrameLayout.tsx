"use client"

import { useState, useEffect, useCallback } from "react"
import { motion } from "framer-motion"
import { FrameComponent } from "./FrameComponent"
import { Switch } from "@/components/ui/switch"
import { ArrowRight, Play, Pause } from "lucide-react"
import Link from "next/link"
import { useMobile } from "@/hooks/use-mobile"

const GRID_SIZE = 12
const CELL_SIZE = 60 // pixels per grid cell

interface Frame {
  id: number
  video: string
  defaultPos: { x: number; y: number; w: number; h: number }
  corner: string
  edgeHorizontal: string
  edgeVertical: string
  mediaSize: number
  borderThickness: number
  borderSize: number
  autoplayMode: "all" | "hover"
  isHovered: boolean
  category?: string
  thumbnail?: string
  detailUrl?: string // URL para el botón "More"
}

interface DynamicFrameLayoutProps {
  showFrames?: boolean
  autoplayMode?: "all" | "hover"
  setShowFrames?: (value: boolean) => void
  setAutoplayMode?: (value: "all" | "hover") => void
  title?: string
  className?: string
}

/**
 * =====================================================================
 * CONFIGURACIÓN DE VIDEOS E IMÁGENES DEL PORTFOLIO
 * =====================================================================
 *
 * IMÁGENES DE PORTADA:
 * - La imagen principal de portada se encuentra en el objeto videoThumbnails
 * - Para cambiar la imagen de portada, reemplaza la URL correspondiente al ID 14
 * - Ejemplo: videoThumbnails[14] = "/nueva-imagen-portada.png"
 *
 * THUMBNAILS:
 * - Los thumbnails de cada video están definidos en el objeto videoThumbnails
 * - Para cambiar un thumbnail, modifica la URL correspondiente al ID del video
 * - Ejemplo: videoThumbnails[13] = "/nuevo-thumbnail.png"
 *
 * VIDEOS:
 * - Los videos están definidos en el array initialFrames
 * - Cada video tiene las siguientes propiedades:
 *   - id: Identificador único del video
 *   - video: URL del video (Cloudinary u otra plataforma)
 *   - thumbnail: Imagen de vista previa (usada en móviles o cuando falla el video)
 *   - category: Categoría del video (para filtrado)
 *   - detailUrl: URL a la que redirige el botón "More"
 *
 * IMPORTANTE:
 * - Para videos de Cloudinary, usa el formato: "https://res.cloudinary.com/tu-usuario/video/upload/v1/tu-video"
 * - Para imágenes locales, colócalas en la carpeta /public y usa la ruta "/nombre-imagen.jpg"
 *
 * =====================================================================
 */

// Thumbnails para cada video (generados con placeholders)
// AQUÍ PUEDES CAMBIAR LA IMAGEN DE PORTADA Y LOS THUMBNAILS
const videoThumbnails = {
  // Imágenes demo más distintivas para cada frame
  14: "/photography-studio-equipment.png", // Photography
  13: "/fitness-group-workout.png", // Fitness
  11: "/happy-client-testimonial.png", // Testimonial 1
  12: "/positive-business-review.png", // Testimonial 2
  10: "/film-production-set.png", // Production
  1: "/gourmet-plating.png", // Culinary
  3: "/creative-design-studio.png", // General 1
  4: "/modern-office-collaboration.png", // General 2
  2: "/marketing-team-planning.png", // General 3
  5: "/vibrant-abstract-digital-art.png",
  6: "/modern-geometric-patterns.png",
  7: "/tech-workspace-multiple-monitors.png",
  8: "/brainstorming-sticky-notes.png",
  9: "/product-photography-setup.png",
  15: "/placeholder.svg?key=rbcc5",
}

// Modificar el array initialFrames para mantener solo 9 videos
const initialFrames: Frame[] = [
  // Primer video ahora es de fotografía (posición superior izquierda)
  // ESTA ES LA IMAGEN DE PORTADA PRINCIPAL
  {
    id: 14,
    video: "https://res.cloudinary.com/dnpyhsxgh/video/upload/q_auto:low,f_mp4,w_480/v1/oemtduuxlp0v85yr01vu",
    defaultPos: { x: 0, y: 0, w: 4, h: 4 }, // Primera posición (fila 1, columna 1)
    corner: "https://static.cdn-luma.com/files/bcf576df9c38b05f/1_corner_update.png",
    edgeHorizontal: "https://static.cdn-luma.com/files/bcf576df9c38b05f/1_vert_update.png",
    edgeVertical: "https://static.cdn-luma.com/files/bcf576df9c38b05f/1_hori_update.png",
    mediaSize: 1,
    borderThickness: 0,
    borderSize: 80,
    autoplayMode: "all",
    isHovered: false,
    category: "photography",
    thumbnail: videoThumbnails[14], // AQUÍ SE USA LA IMAGEN DE PORTADA
    detailUrl: "/services/photography",
  },
  // Video de gimnasio con texto superpuesto (ahora en segunda posición)
  {
    id: 13,
    video: "https://res.cloudinary.com/dnpyhsxgh/video/upload/q_auto:low,f_mp4,w_480/v1/gym_wereber_wsmaqx",
    defaultPos: { x: 4, y: 0, w: 4, h: 4 }, // Primera fila, segunda columna (movido)
    corner: "https://static.cdn-luma.com/files/9e67e05f37e52522/4_corner_update.png",
    edgeHorizontal: "https://static.cdn-luma.com/files/9e67e05f37e52522/4_hori_update.png",
    edgeVertical: "https://static.cdn-luma.com/files/9e67e05f37e52522/4_vert_update.png",
    mediaSize: 1,
    borderThickness: 0,
    borderSize: 80,
    autoplayMode: "all",
    isHovered: false,
    category: "fitness",
    thumbnail: videoThumbnails[13],
    detailUrl: "/instagram-reels", // Actualizado para apuntar a la nueva página
  },
  // Primer video de testimoniales (ahora en tercera posición)
  {
    id: 11,
    video: "https://res.cloudinary.com/dnpyhsxgh/video/upload/q_auto:low,f_mp4,w_480/v1/real_testimonials_zt6v4y",
    defaultPos: { x: 8, y: 0, w: 4, h: 4 }, // Primera fila, tercera columna (movido)
    corner: "https://static.cdn-luma.com/files/bcf576df9c38b05f/1_corner_update.png",
    edgeHorizontal: "https://static.cdn-luma.com/files/bcf576df9c38b05f/1_vert_update.png",
    edgeVertical: "https://static.cdn-luma.com/files/bcf576df9c38b05f/1_hori_update.png",
    mediaSize: 1,
    borderThickness: 0,
    borderSize: 80,
    autoplayMode: "all",
    isHovered: false,
    category: "testimonial",
    thumbnail: videoThumbnails[11],
    detailUrl: "/under-construction",
  },
  // Segundo video de testimoniales (ahora en cuarta posición)
  {
    id: 12,
    video:
      "https://res.cloudinary.com/dnpyhsxgh/video/upload/q_auto:low,f_mp4,w_480/v1745620183/real_testimonials2_mhgbcv.mp4",
    defaultPos: { x: 0, y: 4, w: 4, h: 4 }, // Segunda fila, primera columna (movido)
    corner: "https://static.cdn-luma.com/files/3d36d1e0dba2476c/3_Corner_update.png",
    edgeHorizontal: "https://static.cdn-luma.com/files/3d36d1e0dba2476c/3_hori_update.png",
    edgeVertical: "https://static.cdn-luma.com/files/3d36d1e0dba2476c/3_Vert_update.png",
    mediaSize: 1,
    borderThickness: 0,
    borderSize: 80,
    autoplayMode: "all",
    isHovered: false,
    category: "testimonial",
    thumbnail: videoThumbnails[12],
    detailUrl: "/under-construction",
  },
  // Video de CAST FACTORY (ahora en quinta posición)
  {
    id: 10,
    video: "https://res.cloudinary.com/dnpyhsxgh/video/upload/q_auto:low,f_mp4,w_480/v1/ca0dvncqhqgux6ewqm2e",
    defaultPos: { x: 4, y: 4, w: 4, h: 4 }, // Segunda fila, segunda columna (movido)
    corner: "https://static.cdn-luma.com/files/981e483f71aa764b/9_corner.png",
    edgeHorizontal: "https://static.cdn-luma.com/files/981e483f71aa764b/9_hori.png",
    edgeVertical: "https://static.cdn-luma.com/files/981e483f71aa764b/9_vert.png",
    mediaSize: 1,
    borderThickness: 0,
    borderSize: 80,
    autoplayMode: "all",
    isHovered: false,
    category: "production",
    thumbnail: videoThumbnails[10],
    detailUrl: "/under-construction",
  },
  // Los videos originales ahora van después
  {
    id: 1,
    video: "https://res.cloudinary.com/dnpyhsxgh/video/upload/q_auto:low,f_mp4,w_480/v1/gz8sthtwiyhw3r7lfn21",
    defaultPos: { x: 8, y: 4, w: 4, h: 4 }, // Segunda fila, tercera columna (movido)
    corner: "https://static.cdn-luma.com/files/bcf576df9c38b05f/1_corner_update.png",
    edgeHorizontal: "https://static.cdn-luma.com/files/bcf576df9c38b05f/1_vert_update.png",
    edgeVertical: "https://static.cdn-luma.com/files/bcf576df9c38b05f/1_hori_update.png",
    mediaSize: 1,
    borderThickness: 0,
    borderSize: 80,
    autoplayMode: "all",
    isHovered: false,
    category: "culinary",
    thumbnail: videoThumbnails[1],
    detailUrl: "/under-construction",
  },
  // Reemplazando los videos de Vimeo que causan errores con videos de Cloudinary
  {
    id: 3,
    video: "https://res.cloudinary.com/dnpyhsxgh/video/upload/q_auto:low,f_mp4,w_480/v1/oemtduuxlp0v85yr01vu",
    defaultPos: { x: 0, y: 8, w: 4, h: 4 }, // Tercera fila, primera columna
    corner: "https://static.cdn-luma.com/files/3d36d1e0dba2476c/3_Corner_update.png",
    edgeHorizontal: "https://static.cdn-luma.com/files/3d36d1e0dba2476c/3_hori_update.png",
    edgeVertical: "https://static.cdn-luma.com/files/3d36d1e0dba2476c/3_Vert_update.png",
    mediaSize: 1,
    borderThickness: 0,
    borderSize: 80,
    autoplayMode: "all",
    isHovered: false,
    category: "general",
    thumbnail: videoThumbnails[3],
    detailUrl: "/under-construction",
  },
  // Después del video con id: 3 y antes del video con id: 2, añadir el siguiente video:
  {
    id: 4,
    video: "https://res.cloudinary.com/dnpyhsxgh/video/upload/q_auto:low,f_mp4,w_480/v1/gym_wereber_wsmaqx",
    defaultPos: { x: 4, y: 8, w: 4, h: 4 }, // Tercera fila, segunda columna
    corner: "https://static.cdn-luma.com/files/9e67e05f37e52522/4_corner_update.png",
    edgeHorizontal: "https://static.cdn-luma.com/files/9e67e05f37e52522/4_hori_update.png",
    edgeVertical: "https://static.cdn-luma.com/files/9e67e05f37e52522/4_vert_update.png",
    mediaSize: 1,
    borderThickness: 0,
    borderSize: 80,
    autoplayMode: "all",
    isHovered: false,
    category: "general",
    thumbnail: videoThumbnails[4],
    detailUrl: "/under-construction",
  },
  // Video 2 ahora en la posición del video 5 (tercera fila, tercera columna)
  {
    id: 2,
    video: "https://res.cloudinary.com/dnpyhsxgh/video/upload/q_auto:low,f_mp4,w_480/v1/real_testimonials_zt6v4y",
    defaultPos: { x: 8, y: 8, w: 4, h: 4 }, // Tercera fila, tercera columna
    corner: "https://static.cdn-luma.com/files/bcf576df9c38b05f/2_corner_update.png",
    edgeHorizontal: "https://static.cdn-luma.com/files/bcf576df9c38b05f/2_vert_update.png",
    edgeVertical: "https://static.cdn-luma.com/files/bcf576df9c38b05f/2_hori_update.png",
    mediaSize: 1,
    borderThickness: 0,
    borderSize: 80,
    autoplayMode: "all",
    isHovered: false,
    category: "general",
    thumbnail: videoThumbnails[2],
    detailUrl: "/under-construction",
  },
]

export default function DynamicFrameLayout({
  showFrames = false,
  autoplayMode = "all",
  setShowFrames,
  setAutoplayMode,
  title,
  className,
}: DynamicFrameLayoutProps) {
  const [frames, setFrames] = useState<Frame[]>(initialFrames)
  const [hovered, setHovered] = useState<{ row: number; col: number } | null>(null)
  const [hoveredFrameId, setHoveredFrameId] = useState<number | null>(null)
  const [hoverSize, setHoverSize] = useState(6)
  const [gapSize, setGapSize] = useState(5) // Gap para desktop y móvil
  const [showControls, setShowControls] = useState(false)
  const [cleanInterface, setCleanInterface] = useState(true)
  const [internalShowFrames, setInternalShowFrames] = useState(false)
  const [internalAutoplayMode, setInternalAutoplayMode] = useState<"all" | "hover">(autoplayMode)
  const [activeCategory, setActiveCategory] = useState<string | null>(null)
  const [isMobile, setIsMobile] = useState(false)
  const [isIOS, setIsIOS] = useState(false)
  const [useThumbnails, setUseThumbnails] = useState(false)
  const [videoMode, setVideoMode] = useState<"videos" | "thumbnails">("videos")
  const [visibleFrames, setVisibleFrames] = useState<Frame[]>([])
  const [loadedVideos, setLoadedVideos] = useState<Set<number>>(new Set())

  const { isMobile: mobile, isLoaded } = useMobile()

  // Función para optimizar la URL del video para mejor rendimiento
  const getOptimizedVideoUrl = (url: string) => {
    // Si ya contiene parámetros de optimización, devolver la URL tal cual
    if (url.includes("q_auto:low")) {
      return url
    }

    // Añadir parámetros de optimización para Cloudinary
    if (url.includes("cloudinary.com")) {
      return url.replace("/upload/v1/", "/upload/q_auto:low,f_mp4,w_480/v1/")
    }

    return url
  }

  // Función para precargar videos de forma optimizada
  const preloadVideos = useCallback(
    (frames: Frame[]) => {
      if (mobile || useThumbnails) return // No precargar en móviles

      // Solo precargar los videos visibles actualmente y que no se hayan cargado ya
      const visibleFrames = activeCategory ? frames.filter((frame) => frame.category === activeCategory) : frames

      // Limitar a máximo 2 videos precargados para no sobrecargar
      const framesToPreload = visibleFrames.filter((frame) => !loadedVideos.has(frame.id)).slice(0, 2)

      framesToPreload.forEach((frame) => {
        try {
          const video = document.createElement("video")
          video.preload = "metadata"
          video.muted = true
          video.src = getOptimizedVideoUrl(frame.video)
          video.load()

          // Marcar como cargado cuando se cargan los metadatos
          video.onloadedmetadata = () => {
            setLoadedVideos((prev) => new Set([...prev, frame.id]))
            video.remove()
          }

          // Manejar errores de carga
          video.onerror = () => {
            console.log(`Error precargando video ${frame.id}`)
            video.remove()
            video.remove()
          }
        } catch (e) {
          console.error("Error en precarga:", e)
        }
      })
    },
    [mobile, useThumbnails, activeCategory, loadedVideos],
  )

  // Detectar si es un dispositivo móvil y específicamente iOS
  useEffect(() => {
    const checkDevice = () => {
      const userAgent = navigator.userAgent || navigator.vendor || (window as any).opera
      const mobileRegex = /android|webos|iphone|ipad|ipod|blackberry|iemobile|opera mini/i
      const iOSRegex = /iphone|ipad|ipod/i

      const isMobileDevice = mobileRegex.test(userAgent.toLowerCase())
      const isIOSDevice = iOSRegex.test(userAgent.toLowerCase())

      setIsMobile(isMobileDevice)
      setIsIOS(isIOSDevice)

      // En móviles, usar thumbnails por defecto
      if (isMobileDevice) {
        setVideoMode("thumbnails")
        setUseThumbnails(true)
      }
    }

    checkDevice()
    window.addEventListener("resize", checkDevice)

    return () => {
      window.removeEventListener("resize", checkDevice)
    }
  }, [])

  // Implementar lazy loading para videos
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const videoId = Number.parseInt(entry.target.getAttribute("data-video-id") || "0")
            if (videoId && !loadedVideos.has(videoId)) {
              // Cargar el video cuando sea visible
              const videoElement = entry.target.querySelector("video")
              if (videoElement) {
                videoElement.load()
                setLoadedVideos((prev) => new Set([...prev, videoId]))
              }
            }
          }
        })
      },
      { threshold: 0.1 },
    )

    // Observar todos los contenedores de video
    document.querySelectorAll("[data-video-id]").forEach((el) => {
      observer.observe(el)
    })

    return () => {
      observer.disconnect()
    }
  }, [loadedVideos])

  // Cambiar la función que limita los videos en iOS para mostrar todos los frames
  useEffect(() => {
    // Mostrar todos los frames, sin limitar en iOS
    setVisibleFrames(frames)
  }, [frames])

  // Extraer categorías únicas de los frames
  const categories = Array.from(new Set(frames.map((frame) => frame.category))).filter(Boolean) as string[]

  // Filtrar frames por categoría si hay una categoría activa
  const filteredFrames = activeCategory
    ? visibleFrames.filter((frame) => frame.category === activeCategory)
    : visibleFrames

  // Sincronizar estados internos con props
  useEffect(() => {
    setInternalShowFrames(showFrames)
  }, [showFrames])

  useEffect(() => {
    setInternalAutoplayMode(autoplayMode)
  }, [autoplayMode])

  // Propagar cambios hacia arriba si se proporcionaron las funciones
  const updateShowFrames = useCallback(
    (value: boolean) => {
      setInternalShowFrames(false)
      if (setShowFrames) {
        setShowFrames(false)
      }
    },
    [setShowFrames],
  )

  const updateAutoplayMode = useCallback(
    (value: "all" | "hover") => {
      setInternalAutoplayMode(value)
      if (setAutoplayMode) {
        setAutoplayMode(value)
      }
    },
    [setAutoplayMode],
  )

  // Precargar videos cuando cambia la categoría o el modo de visualización
  useEffect(() => {
    preloadVideos(frames)
  }, [preloadVideos, frames, activeCategory, videoMode])

  // Modificar la función getRowSizes para manejar 3 filas en lugar de 5
  const getRowSizes = () => {
    if (hovered === null) {
      return "1fr 1fr 1fr" // 3 filas de igual tamaño
    }
    const { row } = hovered
    const nonHoveredSize = (12 - hoverSize) / 2 // Distribuir el espacio restante entre 2 filas
    return [0, 1, 2].map((r) => (r === row ? `${hoverSize}fr` : `${nonHoveredSize}fr`)).join(" ")
  }

  const getColSizes = () => {
    if (hovered === null) {
      return "4fr 4fr 4fr"
    }
    const { col } = hovered
    const nonHoveredSize = (12 - hoverSize) / 2
    return [0, 1, 2].map((c) => (c === col ? `${hoverSize}fr` : `${nonHoveredSize}fr`)).join(" ")
  }

  const getTransformOrigin = (x: number, y: number) => {
    const vertical = y === 0 ? "top" : y === 4 ? "center" : y === 8 ? "bottom" : y === 12 ? "bottom" : "bottom"
    const horizontal = x === 0 ? "left" : x === 4 ? "center" : "right"
    return `${vertical} ${horizontal}`
  }

  const updateFrameProperty = (id: number, property: keyof Frame, value: number) => {
    setFrames(frames.map((frame) => (frame.id === id ? { ...frame, [property]: value } : frame)))
  }

  const toggleControls = () => {
    setShowControls(!showControls)
  }

  const toggleCleanInterface = () => {
    setCleanInterface(!cleanInterface)
    if (!cleanInterface) {
      setShowControls(false)
    }
  }

  const toggleVideoMode = () => {
    // Si estamos cambiando de thumbnails a videos, precargar primero
    if (useThumbnails) {
      // Precargar antes de cambiar el modo
      preloadVideos(filteredFrames)
      // Cambiar después de un pequeño retraso
      setTimeout(() => {
        setVideoMode("videos")
        setUseThumbnails(false)
      }, 300)
    } else {
      setVideoMode("thumbnails")
      setUseThumbnails(true)
    }
  }

  // Función para obtener la etiqueta del frame
  const getFrameLabel = (frame: Frame) => {
    if (frame.category === "testimonial") {
      return `Testimonial ${frame.id === 11 ? "1" : "2"}`
    } else if (frame.category === "fitness") {
      return "Fitness Promo"
    } else if (frame.category === "production") {
      return "Production"
    } else if (frame.category === "culinary") {
      return "Culinary Art"
    } else if (frame.category === "video") {
      return "Video"
    } else if (frame.category === "photography") {
      return "Photography"
    } else {
      return `Frame ${frame.id}`
    }
  }

  // Modificar la función getGridLayout para hacer las secciones más pequeñas en iOS
  const getGridLayout = () => {
    if (!isLoaded) return {}

    if (mobile) {
      // Diseño específico para móviles (iOS y Android)
      return {
        display: "grid",
        gridTemplateColumns: "repeat(3, 1fr)", // 3 columnas para móviles
        gap: `${gapSize}px`, // Usar el mismo gap que en desktop (5px)
        padding: "5px", // Añadir padding de 5px para mantener la misma distancia desde los bordes
        margin: "0", // Eliminar cualquier margen
      }
    } else {
      // Original grid layout for desktop/tablet
      return {
        display: "grid",
        gridTemplateRows: getRowSizes(),
        gridTemplateColumns: getColSizes(),
        gap: `${gapSize}px`,
        padding: "5px", // Añadir padding de 5px para mantener la misma distancia desde los bordes
        transition: "grid-template-rows 0.4s ease, grid-template-columns 0.4s ease",
      }
    }
  }

  // Estilo específico para el contenedor de la cuadrícula en móvil
  const mobileGridStyle = mobile
    ? {
        display: "grid",
        gridTemplateColumns: "repeat(3, 1fr)",
        gap: `${gapSize}px`, // Usar el mismo gap vertical y horizontal (5px)
        padding: "5px", // Añadir padding de 5px para mantener la misma distancia desde los bordes
        margin: 0,
      }
    : {}

  return (
    <div className={`w-full h-full ${className || ""}`}>
      {title && <h2 className="text-2xl md:text-3xl font-bold mb-2 md:mb-4 mt-0 md:mt-0">{title}</h2>}

      {!mobile && (
        <div className="flex items-center justify-between gap-4 mb-4 mt-6 flex-wrap">
          <div className="flex items-center space-x-4">
            <div className="flex items-center space-x-2 relative">
              {internalAutoplayMode === "all" ? (
                <Play size={14} className="absolute left-1 top-1/2 transform -translate-y-1/2 text-white/50 z-0" />
              ) : (
                <Pause size={14} className="absolute left-1 top-1/2 transform -translate-y-1/2 text-white/50 z-0" />
              )}
              <Switch
                id="autoplay-toggle"
                checked={internalAutoplayMode === "all"}
                onCheckedChange={(checked) => {
                  updateAutoplayMode(checked ? "all" : "hover")
                }}
                className="z-10 relative switch-compact"
                thumbClassName="switch-thumb"
              />
              <style jsx global>{`
                .switch-compact [data-state="checked"] > .switch-thumb {
                  transform: translateX(calc(100% - 6px)) !important;
                }
                
                .switch-compact .switch-thumb {
                  width: 14px !important;
                  height: 14px !important;
                  transform: translateX(2px) !important;
                }
              `}</style>
              <label htmlFor="autoplay-toggle" className="text-sm text-white/70">
                {internalAutoplayMode === "all" ? "Autoplay All" : "Hover Autoplay"}
              </label>
            </div>
          </div>
        </div>
      )}

      {/* Aplicar el estilo directamente al contenedor para asegurar que se aplique correctamente */}
      <div className="relative w-full h-full" style={mobile ? mobileGridStyle : getGridLayout()}>
        {filteredFrames.map((frame) => {
          const row = Math.floor(frame.defaultPos.y / 4)
          const col = Math.floor(frame.defaultPos.x / 4)
          const transformOrigin = getTransformOrigin(frame.defaultPos.x, frame.defaultPos.y)
          const isFrameHovered = hoveredFrameId === frame.id

          return (
            <motion.div
              key={frame.id}
              className="relative"
              style={{
                transformOrigin,
                transition: "transform 0.4s ease",
                ...(mobile ? {} : { gridRow: row + 1, gridColumn: col + 1 }),
                height: isIOS ? "90px" : mobile ? "100px" : "auto", // Altura más pequeña para móviles
                margin: "0", // Eliminar márgenes
                padding: "0", // Eliminar padding
              }}
              onMouseEnter={() => {
                if (!mobile) {
                  setHovered({ row, col })
                  setHoveredFrameId(frame.id)
                }
              }}
              onMouseLeave={() => {
                if (!mobile) {
                  setHovered(null)
                  setHoveredFrameId(null)
                }
                setHovered(null)
                setHoveredFrameId(null)
              }}
              data-video-id={frame.id}
            >
              {/* Si estamos en modo thumbnails o en móvil, mostrar imagen en lugar de video */}
              {useThumbnails || mobile || isIOS ? (
                <div className="w-full h-full relative group">
                  <img
                    src={frame.thumbnail || "/placeholder.svg"}
                    alt={`Thumbnail for ${getFrameLabel(frame)}`}
                    className="w-full h-full object-cover rounded-md" // Añadir bordes redondeados
                    loading="lazy"
                  />

                  {/* Overlay with label always visible on mobile */}
                  <div
                    className={`absolute inset-0 bg-black/40 ${mobile ? "opacity-100" : "opacity-0 group-hover:opacity-100"} transition-opacity duration-300 rounded-md`} // Añadir bordes redondeados
                  ></div>

                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="text-center p-2">
                      <p className="text-white font-medium text-xs bg-black/50 px-2 py-1 rounded">
                        {getFrameLabel(frame)}
                      </p>
                    </div>
                  </div>

                  {/* Botón "More" always visible on mobile */}
                  <div
                    className={`absolute bottom-1 right-1 ${mobile ? "opacity-100" : "opacity-0 group-hover:opacity-100"} transition-opacity duration-300`}
                  >
                    <Link
                      href={frame.detailUrl || "#"}
                      className="flex items-center gap-1 bg-hover text-black px-2 py-0.5 rounded-md text-xs font-medium transition-colors hover:bg-white"
                    >
                      More <ArrowRight size={10} className="ml-1" />
                    </Link>
                  </div>
                </div>
              ) : (
                <div className="relative w-full h-full group">
                  <FrameComponent
                    video={getOptimizedVideoUrl(frame.video)}
                    width="100%"
                    height="100%"
                    className="absolute inset-0"
                    corner={frame.corner}
                    edgeHorizontal={frame.edgeHorizontal}
                    edgeVertical={frame.edgeVertical}
                    mediaSize={frame.mediaSize}
                    borderThickness={frame.borderThickness}
                    borderSize={frame.borderSize}
                    onMediaSizeChange={(value) => updateFrameProperty(frame.id, "mediaSize", value)}
                    onBorderThicknessChange={(value) => updateFrameProperty(frame.id, "borderThickness", value)}
                    onBorderSizeChange={(value) => updateFrameProperty(frame.id, "borderSize", value)}
                    showControls={showControls && !cleanInterface}
                    label={getFrameLabel(frame)}
                    showFrame={internalShowFrames}
                    autoplayMode={internalAutoplayMode}
                    isHovered={
                      hovered?.row === Math.floor(frame.defaultPos.y / 4) &&
                      hovered?.col === Math.floor(frame.defaultPos.x / 4)
                    }
                  />

                  {/* Overlay oscuro al hacer hover */}
                  <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"></div>

                  {/* Botón "More" con mayor visibilidad */}
                  <div className="absolute bottom-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-20">
                    <Link
                      href={frame.detailUrl || "#"}
                      className="flex items-center gap-1 bg-hover text-black px-4 py-2 rounded-md text-sm font-medium transition-colors hover:bg-white"
                    >
                      More <ArrowRight size={16} className="ml-1" />
                    </Link>
                  </div>
                </div>
              )}
            </motion.div>
          )
        })}
      </div>
    </div>
  )
}
