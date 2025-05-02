"use client"

import { useState } from "react"
import { Star, StarHalf, ExternalLink } from "lucide-react"
import { bowlbyOne } from "@/app/fonts"
import { motion } from "framer-motion"
import Image from "next/image"

interface Review {
  id: number
  name: string
  avatar: string
  rating: number
  date: string
  text: string
}

// Datos de ejemplo para las reseñas
const reviews: Review[] = [
  {
    id: 1,
    name: "Sarah Johnson",
    avatar: "/serene-gaze.png",
    rating: 5,
    date: "2 weeks ago",
    text: "Ugly Studio transformed our brand identity completely. Their creative approach and attention to detail exceeded our expectations. The team was responsive and collaborative throughout the entire process.",
  },
  {
    id: 2,
    name: "Michael Chen",
    avatar: "/thoughtful-gaze.png",
    rating: 5,
    date: "1 month ago",
    text: "Working with Ugly was the best decision we made for our product launch. Their video production quality is outstanding, and they delivered everything ahead of schedule.",
  },
  {
    id: 3,
    name: "Emma Rodriguez",
    avatar: "/serene-latina.png",
    rating: 4.5,
    date: "2 months ago",
    text: "Great experience working with the team. They really understood our vision and brought it to life. The only reason for 4.5 stars is that we had a slight delay in the final delivery, but the quality made up for it.",
  },
  {
    id: 4,
    name: "David Thompson",
    avatar: "/thoughtful-gaze.png",
    rating: 5,
    date: "3 months ago",
    text: "Ugly Studio's approach to design is refreshingly different. They're not afraid to push boundaries while still keeping the end user in mind. Our website redesign has received countless compliments.",
  },
  {
    id: 5,
    name: "Olivia Kim",
    avatar: "/serene-asian-woman.png",
    rating: 5,
    date: "3 months ago",
    text: "The motion graphics Ugly created for our campaign were absolutely stunning. They captured our brand essence perfectly and helped us stand out in a crowded market.",
  },
]

export default function GoogleReviews() {
  const [activeReview, setActiveReview] = useState(0)

  // Calcular la calificación promedio
  const averageRating = reviews.reduce((acc, review) => acc + review.rating, 0) / reviews.length

  // Renderizar estrellas basadas en la calificación
  const renderStars = (rating: number) => {
    const stars = []
    const fullStars = Math.floor(rating)
    const hasHalfStar = rating % 1 !== 0

    // Estrellas completas
    for (let i = 0; i < fullStars; i++) {
      stars.push(<Star key={`full-${i}`} className="fill-yellow-400 text-yellow-400" size={18} />)
    }

    // Media estrella si es necesario
    if (hasHalfStar) {
      stars.push(<StarHalf key="half" className="fill-yellow-400 text-yellow-400" size={18} />)
    }

    // Estrellas vacías
    const emptyStars = 5 - Math.ceil(rating)
    for (let i = 0; i < emptyStars; i++) {
      stars.push(<Star key={`empty-${i}`} className="text-gray-300" size={18} />)
    }

    return stars
  }

  const nextReview = () => {
    setActiveReview((prev) => (prev === reviews.length - 1 ? 0 : prev + 1))
  }

  const prevReview = () => {
    setActiveReview((prev) => (prev === 0 ? reviews.length - 1 : prev - 1))
  }

  return (
    <div className="w-full bg-white rounded-lg shadow-lg p-6 md:p-8">
      {/* Google Reviews Header */}
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-3">
          <div className="relative w-8 h-8">
            <Image src="/colorful-search-bar.png" alt="Google" width={32} height={32} className="object-contain" />
          </div>
          <div>
            <h3 className={`${bowlbyOne.className} text-lg text-gray-800`}>Google Reviews</h3>
            <div className="flex items-center gap-2">
              <div className="flex">{renderStars(averageRating)}</div>
              <span className="text-sm font-medium text-gray-700">{averageRating.toFixed(1)}</span>
              <span className="text-sm text-gray-500">({reviews.length} reviews)</span>
            </div>
          </div>
        </div>

        <a
          href="https://g.page/r/CQlSXDrBblHnEAI"
          target="_blank"
          rel="noopener noreferrer"
          className="text-blue-600 hover:text-blue-800 text-sm flex items-center gap-1"
        >
          View all <ExternalLink size={14} />
        </a>
      </div>

      {/* Featured Review Carousel */}
      <div className="relative">
        <div className="overflow-hidden">
          <motion.div
            key={activeReview}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.3 }}
            className="bg-gray-50 rounded-lg p-4 md:p-6"
          >
            <div className="flex items-start gap-4">
              <div className="relative w-10 h-10 rounded-full overflow-hidden flex-shrink-0">
                <Image
                  src={reviews[activeReview].avatar || "/placeholder.svg"}
                  alt={reviews[activeReview].name}
                  width={40}
                  height={40}
                  className="object-cover"
                />
              </div>

              <div className="flex-grow">
                <div className="flex justify-between items-start">
                  <div>
                    <h4 className="font-medium text-gray-900">{reviews[activeReview].name}</h4>
                    <div className="flex items-center gap-2 mt-1">
                      <div className="flex">{renderStars(reviews[activeReview].rating)}</div>
                      <span className="text-xs text-gray-500">{reviews[activeReview].date}</span>
                    </div>
                  </div>

                  <div className="relative w-5 h-5">
                    <Image
                      src="/colorful-google-logo.png"
                      alt="Google"
                      width={20}
                      height={20}
                      className="object-contain opacity-60"
                    />
                  </div>
                </div>

                <p className="mt-3 text-gray-700 text-sm">{reviews[activeReview].text}</p>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Navigation Dots */}
        <div className="flex justify-center mt-4 gap-2">
          {reviews.map((_, index) => (
            <button
              key={index}
              onClick={() => setActiveReview(index)}
              className={`w-2 h-2 rounded-full transition-colors ${
                index === activeReview ? "bg-blue-600" : "bg-gray-300"
              }`}
              aria-label={`Go to review ${index + 1}`}
            />
          ))}
        </div>

        {/* Navigation Arrows */}
        <button
          onClick={prevReview}
          className="absolute top-1/2 left-0 -translate-y-1/2 -translate-x-4 w-8 h-8 rounded-full bg-white shadow-md flex items-center justify-center hover:bg-gray-100 transition-colors"
          aria-label="Previous review"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M15 18l-6-6 6-6" />
          </svg>
        </button>

        <button
          onClick={nextReview}
          className="absolute top-1/2 right-0 -translate-y-1/2 translate-x-4 w-8 h-8 rounded-full bg-white shadow-md flex items-center justify-center hover:bg-gray-100 transition-colors"
          aria-label="Next review"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M9 18l6-6-6-6" />
          </svg>
        </button>
      </div>

      {/* Call to Action */}
      <div className="mt-6 text-center">
        <a
          href="https://g.page/r/CQlSXDrBblHnEAI/review"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700 transition-colors"
        >
          <Star size={16} />
          Leave a review
        </a>
      </div>
    </div>
  )
}
