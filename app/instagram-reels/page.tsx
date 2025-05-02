"use client"

import { useState, useEffect, useRef } from "react"
import {
  ArrowLeft,
  Heart,
  MessageCircle,
  Send,
  Bookmark,
  MoreHorizontal,
  ChevronLeft,
  ChevronRight,
} from "lucide-react"
import Link from "next/link"
import { useMobile } from "@/hooks/use-mobile"
import Image from "next/image"

// Tipo para los reels de Instagram
interface InstagramReel {
  id: string
  url: string
  caption: string
  username: string
  likes: number
  comments: number
  timestamp: string
}

export default function InstagramReelsPage() {
  const [loading, setLoading] = useState(true)
  const [currentFeaturedIndex, setCurrentFeaturedIndex] = useState(0)
  const carouselRef = useRef<HTMLDivElement>(null)
  const { isMobile } = useMobile()
  const [autoplay, setAutoplay] = useState(true)
  const autoplayRef = useRef<NodeJS.Timeout | null>(null)
  const [iframeKeys, setIframeKeys] = useState<Record<number, number>>({})
  const [liked, setLiked] = useState<Record<string, boolean>>({})

  // Reels de Instagram con formato similar a posts de Instagram
  const instagramReels: InstagramReel[] = [
    {
      id: "reel1",
      url: "https://www.instagram.com/p/DICJQKXuney/",
      caption: "Proyecto creativo destacado ✨ #creatividad #diseño #UglyContent",
      username: "uglycontent",
      likes: 245,
      comments: 32,
      timestamp: "2h",
    },
    {
      id: "reel2",
      url: "https://www.instagram.com/p/DFqjYWCR-pJ/",
      caption: "Técnicas visuales innovadoras para nuestros clientes 🎨 #técnicas #innovación",
      username: "uglycontent",
      likes: 189,
      comments: 17,
      timestamp: "5h",
    },
    {
      id: "reel3",
      url: "https://www.instagram.com/p/DFtSKHIR02j/",
      caption: "Detrás de escena de nuestra última producción 🎬 #behindthescenes #producción",
      username: "uglycontent",
      likes: 312,
      comments: 41,
      timestamp: "1d",
    },
    {
      id: "reel4",
      url: "https://www.instagram.com/p/DFxs1LHxIGR/",
      caption: "Innovación en contenido visual para marcas líderes 🚀 #marketing #contenido",
      username: "uglycontent",
      likes: 276,
      comments: 38,
      timestamp: "2d",
    },
  ]

  // Simular carga
  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false)
    }, 1500)

    return () => clearTimeout(timer)
  }, [])

  // Navegar por el carrusel de reels
  const navigateCarousel = (direction: "prev" | "next") => {
    const newIndex =
      direction === "prev"
        ? currentFeaturedIndex === 0
          ? instagramReels.length - 1
          : currentFeaturedIndex - 1
        : currentFeaturedIndex === instagramReels.length - 1
          ? 0
          : currentFeaturedIndex + 1

    // Regenerar la key del iframe actual para forzar su recarga
    setIframeKeys((prev) => ({
      ...prev,
      [currentFeaturedIndex]: (prev[currentFeaturedIndex] || 0) + 1,
    }))

    setCurrentFeaturedIndex(newIndex)
  }

  // Autoplay para el carrusel
  useEffect(() => {
    if (autoplay) {
      autoplayRef.current = setInterval(() => {
        navigateCarousel("next")
      }, 8000) // Cambiar cada 8 segundos
    }

    return () => {
      if (autoplayRef.current) {
        clearInterval(autoplayRef.current)
      }
    }
  }, [autoplay, currentFeaturedIndex])

  // Pausar autoplay cuando el usuario interactúa
  const handleUserInteraction = () => {
    if (autoplayRef.current) {
      clearInterval(autoplayRef.current)
      setAutoplay(false)
    }
  }

  // Función para determinar si un iframe debe mostrarse
  const shouldShowIframe = (index: number) => {
    return index === currentFeaturedIndex
  }

  // Manejar like
  const handleLike = (reelId: string) => {
    setLiked((prev) => ({
      ...prev,
      [reelId]: !prev[reelId],
    }))
  }

  return (
    <div className="min-h-screen bg-[#FAFAFA] dark:bg-black text-black dark:text-white">
      {/* Header estilo Instagram */}
      <header className="fixed top-0 left-0 right-0 bg-white dark:bg-black z-50 border-b border-gray-200 dark:border-gray-800">
        <div className="container mx-auto px-4 h-14 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2">
            <ArrowLeft size={24} />
          </Link>

          <div className="flex items-center">
            <span className="font-semibold text-base">Reels</span>
          </div>

          <div className="w-6">{/* Espacio para mantener el header centrado */}</div>
        </div>
      </header>

      {/* Contenido principal */}
      <main className="pt-14 pb-6">
        {/* Estado de carga */}
        {loading ? (
          <div className="flex flex-col items-center justify-center py-20">
            <div className="w-16 h-16 rounded-full border-t-2 border-b-2 border-gray-300 dark:border-gray-700 animate-spin"></div>
          </div>
        ) : (
          <div className="max-w-[470px] mx-auto">
            {/* Carrusel de reels estilo Instagram */}
            <div className="relative">
              {/* Controles del carrusel */}
              <div className="absolute left-2 top-1/2 -translate-y-1/2 z-20">
                <button
                  className="w-7 h-7 flex items-center justify-center rounded-full bg-white/70 dark:bg-black/70 shadow-sm"
                  onClick={() => {
                    navigateCarousel("prev")
                    handleUserInteraction()
                  }}
                >
                  <ChevronLeft size={18} />
                </button>
              </div>

              <div className="absolute right-2 top-1/2 -translate-y-1/2 z-20">
                <button
                  className="w-7 h-7 flex items-center justify-center rounded-full bg-white/70 dark:bg-black/70 shadow-sm"
                  onClick={() => {
                    navigateCarousel("next")
                    handleUserInteraction()
                  }}
                >
                  <ChevronRight size={18} />
                </button>
              </div>

              {/* Indicador de posición estilo Instagram */}
              <div className="absolute top-3 right-3 z-20 flex gap-1">
                {instagramReels.map((_, index) => (
                  <div
                    key={`indicator-${index}`}
                    className={`w-1.5 h-1.5 rounded-full ${
                      index === currentFeaturedIndex ? "bg-blue-500" : "bg-white/50 dark:bg-gray-500/50"
                    }`}
                  />
                ))}
              </div>

              {/* Contenedor de posts estilo Instagram */}
              {instagramReels.map((reel, index) => (
                <div
                  key={reel.id}
                  className={`bg-white dark:bg-black border border-gray-200 dark:border-gray-800 rounded-none mb-4 ${
                    index !== currentFeaturedIndex ? "hidden" : ""
                  }`}
                >
                  {/* Header del post */}
                  <div className="flex items-center justify-between p-3">
                    <div className="flex items-center gap-2">
                      <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-yellow-400 to-pink-600 p-[2px]">
                        <div className="w-full h-full rounded-full bg-white dark:bg-black flex items-center justify-center overflow-hidden">
                          <Image
                            src="/images/logo_ugly_isotipo.png"
                            alt="Ugly Content"
                            width={24}
                            height={24}
                            className="object-cover"
                          />
                        </div>
                      </div>
                      <div>
                        <p className="text-sm font-semibold">{reel.username}</p>
                      </div>
                    </div>
                    <button>
                      <MoreHorizontal size={20} />
                    </button>
                  </div>

                  {/* Contenido del post */}
                  <div className="aspect-[4/5] w-full relative bg-black">
                    {shouldShowIframe(index) ? (
                      <iframe
                        key={`iframe-${index}-${iframeKeys[index] || 0}`}
                        src={`${reel.url}embed`}
                        className="w-full h-full"
                        style={{ border: 0, overflow: "hidden" }}
                        allowFullScreen={true}
                        loading="lazy"
                      ></iframe>
                    ) : (
                      <div className="w-full h-full flex items-center justify-center bg-gray-100 dark:bg-gray-900">
                        <svg width="50" height="50" viewBox="0 0 50 50" fill="none" xmlns="http://www.w3.org/2000/svg">
                          <path
                            d="M25 4.16675C13.4917 4.16675 4.16669 13.4917 4.16669 25.0001C4.16669 36.5084 13.4917 45.8334 25 45.8334C36.5084 45.8334 45.8334 36.5084 45.8334 25.0001C45.8334 13.4917 36.5084 4.16675 25 4.16675ZM37.5 26.0417H26.0417V37.5001H23.9584V26.0417H12.5V23.9584H23.9584V12.5001H26.0417V23.9584H37.5V26.0417Z"
                            fill="#DBDBDB"
                          />
                        </svg>
                      </div>
                    )}
                  </div>

                  {/* Acciones del post */}
                  <div className="p-3">
                    <div className="flex justify-between mb-2">
                      <div className="flex items-center gap-4">
                        <button onClick={() => handleLike(reel.id)} className="transition-transform active:scale-110">
                          <Heart size={24} className={liked[reel.id] ? "fill-red-500 text-red-500" : ""} />
                        </button>
                        <button className="transition-transform active:scale-110">
                          <MessageCircle size={24} />
                        </button>
                        <button className="transition-transform active:scale-110">
                          <Send size={24} />
                        </button>
                      </div>
                      <button className="transition-transform active:scale-110">
                        <Bookmark size={24} />
                      </button>
                    </div>

                    {/* Likes */}
                    <p className="font-semibold text-sm mb-1">
                      {liked[reel.id] ? reel.likes + 1 : reel.likes} Me gusta
                    </p>

                    {/* Caption */}
                    <div className="mb-1">
                      <span className="font-semibold text-sm mr-1">{reel.username}</span>
                      <span className="text-sm">{reel.caption}</span>
                    </div>

                    {/* Comments */}
                    <p className="text-gray-500 dark:text-gray-400 text-sm mb-1">Ver los {reel.comments} comentarios</p>

                    {/* Timestamp */}
                    <p className="text-gray-500 dark:text-gray-400 text-[10px] uppercase">Hace {reel.timestamp}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </main>

      {/* Se eliminó la barra de navegación inferior */}
    </div>
  )
}
