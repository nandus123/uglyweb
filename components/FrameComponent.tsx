"use client"
import { Slider } from "@/components/ui/slider"
import { useEffect, useRef, useState } from "react"
import { RefreshCw } from "lucide-react"

interface FrameComponentProps {
  video: string
  width: number | string
  height: number | string
  className?: string
  corner: string
  edgeHorizontal: string
  edgeVertical: string
  mediaSize: number
  borderThickness: number
  borderSize: number
  onMediaSizeChange: (value: number) => void
  onBorderThicknessChange: (value: number) => void
  onBorderSizeChange: (value: number) => void
  showControls: boolean
  label: string
  showFrame: boolean
  autoplayMode: "all" | "hover"
  isHovered: boolean
}

export function FrameComponent({
  video,
  width,
  height,
  className = "",
  corner,
  edgeHorizontal,
  edgeVertical,
  mediaSize,
  borderThickness,
  borderSize,
  onMediaSizeChange,
  onBorderThicknessChange,
  onBorderSizeChange,
  showControls,
  label,
  showFrame,
  autoplayMode,
  isHovered,
}: FrameComponentProps) {
  const videoRef = useRef<HTMLVideoElement>(null)
  const [isPlaying, setIsPlaying] = useState(false)
  const playAttemptRef = useRef(false)
  const [isMobile, setIsMobile] = useState(false)
  const [useFallbackImage, setUseFallbackImage] = useState(false)
  const [fallbackImageUrl, setFallbackImageUrl] = useState("")

  // Generar una imagen de fallback basada en el label
  useEffect(() => {
    const placeholderUrl = `/placeholder.svg?height=400&width=600&query=${encodeURIComponent(
      `Video thumbnail for ${label}`,
    )}`
    setFallbackImageUrl(placeholderUrl)
  }, [label])

  // Detectar si es un dispositivo móvil
  useEffect(() => {
    const checkMobile = () => {
      const userAgent = navigator.userAgent || navigator.vendor || (window as any).opera
      const mobileRegex = /android|webos|iphone|ipad|ipod|blackberry|iemobile|opera mini/i
      const isMobileDevice = mobileRegex.test(userAgent.toLowerCase())
      setIsMobile(isMobileDevice)

      // En móviles, usar fallback de imagen por defecto
      if (isMobileDevice) {
        setUseFallbackImage(true)
      }
    }

    checkMobile()
    window.addEventListener("resize", checkMobile)

    return () => {
      window.removeEventListener("resize", checkMobile)
    }
  }, [])

  // Optimizar la URL del video para móviles
  const getOptimizedVideoUrl = (originalUrl: string) => {
    if (isMobile) {
      if (originalUrl.includes("cloudinary.com")) {
        return originalUrl.replace("/upload/v1/", "/upload/q_auto:low,f_mp4,w_480/v1/").replace(".mp4", ".mp4")
      }
    }
    return originalUrl
  }

  // Cargar el video con la URL optimizada
  useEffect(() => {
    if (videoRef.current && !useFallbackImage) {
      const optimizedUrl = getOptimizedVideoUrl(video)
      if (videoRef.current.src !== optimizedUrl) {
        videoRef.current.src = optimizedUrl
      }

      // En móviles, configurar para mejor rendimiento
      if (isMobile) {
        videoRef.current.setAttribute("playsinline", "")
        videoRef.current.setAttribute("webkit-playsinline", "")
        videoRef.current.preload = "metadata"
        videoRef.current.muted = true
        videoRef.current.setAttribute("x5-playsinline", "")
        videoRef.current.setAttribute("x5-video-player-type", "h5")
      }
    }
  }, [video, isMobile, useFallbackImage])

  // Handle video playback based on autoplayMode and hover state
  useEffect(() => {
    if (!videoRef.current || useFallbackImage) return

    const shouldPlay = autoplayMode === "all" || (autoplayMode === "hover" && isHovered)

    // Función para intentar reproducir el video con reintentos
    const attemptPlayback = async (attempts = 3) => {
      if (!videoRef.current) return

      try {
        // Asegurarse de que el video esté silenciado para permitir autoplay
        videoRef.current.muted = true

        // Forzar la recarga del video si no está listo
        if (videoRef.current.readyState === 0) {
          videoRef.current.load()
          await new Promise((resolve) => setTimeout(resolve, 100))
        }

        const playPromise = videoRef.current.play()
        if (playPromise !== undefined) {
          playPromise
            .then(() => {
              setIsPlaying(true)
              playAttemptRef.current = false
            })
            .catch((error) => {
              console.log("Video playback prevented:", error.name)

              // Reintentar si quedan intentos
              if (attempts > 1) {
                setTimeout(() => attemptPlayback(attempts - 1), 300)
              } else {
                playAttemptRef.current = false
                // Solo cambiar a imagen de fallback en caso de error persistente
                if (isMobile) {
                  setUseFallbackImage(true)
                }
              }
            })
        }
      } catch (e) {
        console.error("Error during video playback:", e)
        playAttemptRef.current = false
      }
    }

    if (shouldPlay && !isPlaying && !playAttemptRef.current) {
      playAttemptRef.current = true
      attemptPlayback()
    } else if (!shouldPlay && isPlaying && videoRef.current) {
      videoRef.current.pause()
      setIsPlaying(false)
    }

    return () => {
      playAttemptRef.current = false
    }
  }, [isHovered, autoplayMode, isPlaying, isMobile, useFallbackImage])

  // Función para cargar el video con reintento
  const handleManualLoad = () => {
    if (!videoRef.current) return

    setUseFallbackImage(false)

    // Reiniciar el video con URL optimizada
    const optimizedUrl = getOptimizedVideoUrl(video)
    videoRef.current.src = optimizedUrl
    videoRef.current.load()

    // Intentar reproducir inmediatamente
    videoRef.current.muted = true
    videoRef.current.play().catch(console.error)
  }

  return (
    <div
      className={`relative ${className}`}
      style={{
        width,
        height,
        transition: "width 0.3s ease-in-out, height 0.3s ease-in-out",
      }}
    >
      <div className="relative w-full h-full overflow-hidden">
        <div
          className="absolute inset-0 flex items-center justify-center"
          style={{
            zIndex: 1,
            transition: "all 0.3s ease-in-out",
            padding: "0",
            width: "100%",
            height: "100%",
            left: "0",
            top: "0",
          }}
        >
          <div
            className="w-full h-full overflow-hidden"
            style={{
              transform: `scale(${mediaSize})`,
              transformOrigin: "center",
              transition: "transform 0.3s ease-in-out",
            }}
          >
            {/* Video - Siempre visible, sin condiciones de carga */}
            {!useFallbackImage && (
              <video
                className="w-full h-full object-cover"
                src={getOptimizedVideoUrl(video)}
                loop
                muted
                autoPlay
                playsInline
                preload="auto"
                crossOrigin="anonymous"
                ref={videoRef}
                style={{ display: "block" }}
              />
            )}

            {/* Fallback Image para móviles o cuando el video falla */}
            {useFallbackImage && (
              <div className="relative w-full h-full">
                <img
                  src={fallbackImageUrl || "/placeholder.svg"}
                  alt={`Thumbnail for ${label}`}
                  className="w-full h-full object-cover"
                />
                <div className="absolute bottom-0 left-0 right-0 p-1 bg-black/50 text-white text-xs text-center">
                  {label}
                </div>
                {!isMobile && (
                  <button
                    onClick={handleManualLoad}
                    className="absolute top-2 right-2 p-1 bg-white/80 rounded-full hover:bg-white"
                    aria-label="Reload video"
                  >
                    <RefreshCw size={16} className="text-black" />
                  </button>
                )}
              </div>
            )}
          </div>
        </div>

        {/* Controls */}
        {showControls && (
          <div className="absolute bottom-0 left-0 right-0 p-2 bg-black bg-opacity-50 z-10">
            <div className="text-white font-bold mb-2">{label}</div>
            <div className="space-y-2">
              <div>
                <label htmlFor={`media-size-${label}`} className="block text-sm font-medium text-white">
                  Media Size: {mediaSize.toFixed(2)}
                </label>
                <Slider
                  id={`media-size-${label}`}
                  min={0.5}
                  max={1.5}
                  step={0.01}
                  value={[mediaSize]}
                  onValueChange={(value) => onMediaSizeChange(value[0])}
                />
              </div>
              <div>
                <label htmlFor={`border-thickness-${label}`} className="block text-sm font-medium text-white">
                  Border Thickness: {borderThickness}px
                </label>
                <Slider
                  id={`border-thickness-${label}`}
                  min={0}
                  max={20}
                  step={1}
                  value={[borderThickness]}
                  onValueChange={(value) => onBorderThicknessChange(value[0])}
                />
              </div>
              <div>
                <label htmlFor={`border-size-${label}`} className="block text-sm font-medium text-white">
                  Border Size: {borderSize}%
                </label>
                <Slider
                  id={`border-size-${label}`}
                  min={50}
                  max={100}
                  step={1}
                  value={[borderSize]}
                  onValueChange={(value) => onBorderSizeChange(value[0])}
                />
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
