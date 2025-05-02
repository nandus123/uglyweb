"use client"

import { useState, useEffect } from "react"
import { motion } from "framer-motion"
import { bowlbyOne } from "@/app/fonts"
import { Construction, ArrowLeft } from "lucide-react"
import Link from "next/link"
import Image from "next/image"

export default function UnderConstructionPage() {
  const [countdown, setCountdown] = useState(100)

  useEffect(() => {
    const timer = setInterval(() => {
      setCountdown((prev) => {
        if (prev <= 1) {
          clearInterval(timer)
          return 0
        }
        return prev - 1
      })
    }, 100)

    return () => clearInterval(timer)
  }, [])

  return (
    <div className="min-h-screen bg-white flex flex-col items-center justify-center p-4">
      <div className="w-full max-w-md">
        {/* Logo */}
        <div className="flex justify-center mb-8">
          <div className="w-16 h-16 relative">
            <Image src="/images/logo_ugly_isotipo.png" alt="Ugly Logo" fill className="object-contain filter invert" />
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-gray-50 rounded-lg p-6 shadow-sm border border-gray-100 text-center"
        >
          <div className="flex justify-center mb-4">
            <Construction size={48} className="text-[#E5FF52]" />
          </div>

          <h1 className={`${bowlbyOne.className} text-3xl mb-4`}>UNDER CONSTRUCTION</h1>

          <p className="text-gray-600 mb-6">
            We're working hard to bring you amazing content. This section will be available soon!
          </p>

          <div className="w-full bg-gray-200 h-2 rounded-full mb-6 overflow-hidden">
            <motion.div
              className="h-full bg-[#0072FF]"
              initial={{ width: "0%" }}
              animate={{ width: `${100 - countdown}%` }}
              transition={{ duration: 0.5 }}
            />
          </div>

          <Link
            href="/"
            className="inline-flex items-center gap-2 bg-[#0072FF] text-white px-6 py-3 rounded-md hover:bg-[#0058cc] transition-colors"
          >
            <ArrowLeft size={16} />
            Back to Homepage
          </Link>
        </motion.div>
      </div>
    </div>
  )
}
