"use client"

import { bowlbyOne } from "@/app/fonts"
import PhotoCarousel from "@/components/PhotoCarousel"
import { Button } from "@/components/ui/button"
import { ArrowRight } from "lucide-react"
import Link from "next/link"

const portfolioPhotos = [
  {
    src: "/happy-blob-hello.png",
    alt: "Super Friendly illustration",
    title: "Super Friendly",
    subtitle: "Brand Identity & Illustration",
  },
  {
    src: "/salty-back.png",
    alt: "Stay Salty apparel",
    title: "Stay Salty",
    subtitle: "Apparel Design",
  },
  {
    src: "/bold-freebies.png",
    alt: "Chunko Bold Typography",
    title: "Chunko Bold",
    subtitle: "Typography Design",
  },
  {
    src: "/Neon Genesis.png",
    alt: "Digital Dreamscape",
    title: "Digital Dreamscape",
    subtitle: "Digital Art Series",
  },
  {
    src: "/minimalista-proyecto-2.png",
    alt: "Minimal Package",
    title: "Minimal Package",
    subtitle: "Packaging Design",
  },
  {
    src: "/bold-statement.png",
    alt: "Festival Poster",
    title: "Sound Waves",
    subtitle: "Event Branding",
  },
]

const clientPhotos = [
  {
    src: "/shadow-dancer.png",
    alt: "Fashion Campaign",
    title: "Vogue Essence",
    subtitle: "Fashion Campaign",
  },
  {
    src: "/culinary-canvas.png",
    alt: "Culinary Arts",
    title: "Taste Artistry",
    subtitle: "Food Photography",
  },
  {
    src: "/sleek-city-corner.png",
    alt: "Architecture Photography",
    title: "Urban Structures",
    subtitle: "Architectural Series",
  },
  {
    src: "/vibrant-makeup-display.png",
    alt: "Beauty Products",
    title: "Glow Collection",
    subtitle: "Product Photography",
  },
]

export default function PortfolioPage() {
  return (
    <div className="min-h-screen bg-[#141414]">
      {/* Header with spacing for the fixed navbar */}
      <div className="pt-24 pb-12 px-8">
        <div className="container mx-auto max-w-6xl">
          <h1 className={`${bowlbyOne.className} text-3xl md:text-4xl text-white/90 tracking-tight mb-6`}>
            Our Portfolio
          </h1>
          <p className="text-white/60 max-w-2xl">
            Explore our collection of distinctive visual projects. Each piece represents our commitment to bold,
            innovative design that helps brands stand out in crowded markets.
          </p>
        </div>
      </div>

      {/* Featured Projects Carousel */}
      <section className="py-12 px-8">
        <div className="container mx-auto max-w-6xl">
          <PhotoCarousel photos={portfolioPhotos} title="Featured Projects" />
        </div>
      </section>

      {/* Client Work Carousel */}
      <section className="py-12 px-8 bg-[#1a1a1a]">
        <div className="container mx-auto max-w-6xl">
          <PhotoCarousel photos={clientPhotos} title="Client Work" />

          <div className="mt-16 flex justify-center">
            <Button className="rounded-full px-8 py-6 flex items-center gap-2" asChild>
              <Link href="/contact">
                Start your project <ArrowRight size={16} />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="py-12 px-8">
        <div className="container mx-auto max-w-6xl">
          <h2 className={`${bowlbyOne.className} text-2xl md:text-3xl text-white/80 tracking-tight mb-8`}>
            Our Process
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="border border-white/10 rounded-lg p-6 hover:bg-white/5 transition-colors">
              <div className="w-12 h-12 rounded-full bg-white/10 flex items-center justify-center mb-6">
                <span className={`${bowlbyOne.className} text-white/80 text-xl`}>1</span>
              </div>
              <h3 className={`${bowlbyOne.className} text-lg text-white/90 mb-3`}>Discovery</h3>
              <p className="text-white/50 text-sm">
                We start by understanding your brand, audience, and objectives to create a strategic foundation.
              </p>
            </div>

            <div className="border border-white/10 rounded-lg p-6 hover:bg-white/5 transition-colors">
              <div className="w-12 h-12 rounded-full bg-white/10 flex items-center justify-center mb-6">
                <span className={`${bowlbyOne.className} text-white/80 text-xl`}>2</span>
              </div>
              <h3 className={`${bowlbyOne.className} text-lg text-white/90 mb-3`}>Concept</h3>
              <p className="text-white/50 text-sm">
                We develop multiple creative directions to find the most impactful visual approach.
              </p>
            </div>

            <div className="border border-white/10 rounded-lg p-6 hover:bg-white/5 transition-colors">
              <div className="w-12 h-12 rounded-full bg-white/10 flex items-center justify-center mb-6">
                <span className={`${bowlbyOne.className} text-white/80 text-xl`}>3</span>
              </div>
              <h3 className={`${bowlbyOne.className} text-lg text-white/90 mb-3`}>Creation</h3>
              <p className="text-white/50 text-sm">
                We bring concepts to life with meticulous attention to detail and collaborative feedback.
              </p>
            </div>

            <div className="border border-white/10 rounded-lg p-6 hover:bg-white/5 transition-colors">
              <div className="w-12 h-12 rounded-full bg-white/10 flex items-center justify-center mb-6">
                <span className={`${bowlbyOne.className} text-white/80 text-xl`}>4</span>
              </div>
              <h3 className={`${bowlbyOne.className} text-lg text-white/90 mb-3`}>Delivery</h3>
              <p className="text-white/50 text-sm">
                We provide final assets optimized for all platforms and ongoing support as needed.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
