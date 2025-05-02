"use client"

import { useState, useEffect, useCallback } from "react"
import { ChevronLeft, ChevronRight } from "lucide-react"
import useEmblaCarousel from "embla-carousel-react"
import { bowlbyOne } from "@/app/fonts"
import AnimatedImage from "./AnimatedImage"

interface Photo {
  src: string
  alt: string
  title?: string
  subtitle?: string
}

interface PhotoCarouselProps {
  photos: Photo[]
  title?: string
}

export default function PhotoCarousel({ photos, title = "Our Work" }: PhotoCarouselProps) {
  const [emblaRef, emblaApi] = useEmblaCarousel({ loop: false, align: "start" })
  const [prevBtnEnabled, setPrevBtnEnabled] = useState(false)
  const [nextBtnEnabled, setNextBtnEnabled] = useState(true)
  const [selectedIndex, setSelectedIndex] = useState(0)

  const scrollPrev = useCallback(() => emblaApi && emblaApi.scrollPrev(), [emblaApi])
  const scrollNext = useCallback(() => emblaApi && emblaApi.scrollNext(), [emblaApi])

  const onSelect = useCallback(() => {
    if (!emblaApi) return
    setPrevBtnEnabled(emblaApi.canScrollPrev())
    setNextBtnEnabled(emblaApi.canScrollNext())
    setSelectedIndex(emblaApi.selectedScrollSnap())
  }, [emblaApi])

  useEffect(() => {
    if (!emblaApi) return
    onSelect()
    emblaApi.on("select", onSelect)
    emblaApi.on("reInit", onSelect)
  }, [emblaApi, onSelect])

  return (
    <div className="relative">
      <div className="flex justify-between items-center mb-6">
        {title && (
          <h2 className={`${bowlbyOne.className} text-2xl md:text-3xl text-white/80 tracking-tight`}>{title}</h2>
        )}
        <div className={`flex items-center gap-2 ${!title ? "ml-auto" : ""}`}>
          <button
            onClick={scrollPrev}
            disabled={!prevBtnEnabled}
            className={`p-2 rounded-full border border-white/10 ${
              prevBtnEnabled ? "hover:bg-white/10 text-white/80" : "text-white/30 cursor-not-allowed"
            }`}
            aria-label="Previous slide"
          >
            <ChevronLeft size={20} />
          </button>
          <button
            onClick={scrollNext}
            disabled={!nextBtnEnabled}
            className={`p-2 rounded-full border border-white/10 ${
              nextBtnEnabled ? "hover:bg-white/10 text-white/80" : "text-white/30 cursor-not-allowed"
            }`}
            aria-label="Next slide"
          >
            <ChevronRight size={20} />
          </button>
        </div>
      </div>

      <div className="overflow-hidden" ref={emblaRef}>
        <div className="flex">
          {photos.map((photo, index) => (
            <div
              key={index}
              className={`flex-[0_0_90%] sm:flex-[0_0_45%] md:flex-[0_0_30%] min-w-0 pl-4 first:pl-0 ${
                selectedIndex === index ? "opacity-100" : "opacity-80"
              }`}
            >
              <div className="relative aspect-[4/3] overflow-hidden rounded-lg group">
                <AnimatedImage
                  src={photo.src || "/placeholder.svg"}
                  alt={photo.alt}
                  fill
                  className="object-cover transition-transform duration-300 group-hover:scale-105"
                />
                {(photo.title || photo.subtitle) && (
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-4">
                    {photo.title && <h3 className={`${bowlbyOne.className} text-lg text-white`}>{photo.title}</h3>}
                    {photo.subtitle && <p className="text-white/80 text-sm">{photo.subtitle}</p>}
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="flex justify-center mt-6">
        <div className="flex gap-2">
          {photos.map((_, index) => (
            <button
              key={index}
              className={`w-2 h-2 rounded-full ${selectedIndex === index ? "bg-white" : "bg-white/30"}`}
              onClick={() => emblaApi?.scrollTo(index)}
              aria-label={`Go to slide ${index + 1}`}
            />
          ))}
        </div>
      </div>
    </div>
  )
}
