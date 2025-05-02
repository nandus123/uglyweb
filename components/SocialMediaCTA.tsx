"use client"

import { useState, useEffect } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Instagram, Facebook, Twitter, Download, Check, X, FileText } from "lucide-react"
import { bowlbyOne, inter } from "@/app/fonts"
import confetti from "canvas-confetti"
import SocialAuth from "./SocialAuth"
import { generateMarketingGuidePDF } from "@/utils/pdf-generator"

// Tipos para la autenticación social
type SocialPlatform = "instagram" | "facebook" | "twitter"
type AuthStatus = "unauthenticated" | "authenticating" | "authenticated"

export default function SocialMediaCTA() {
  // Estado para el seguimiento de acciones verificadas
  const [verifiedActions, setVerifiedActions] = useState({
    follow: false,
    like: false,
    share: false,
  })

  // Estado para la autenticación de redes sociales
  const [authStatus, setAuthStatus] = useState<Record<SocialPlatform, AuthStatus>>({
    instagram: "unauthenticated",
    facebook: "unauthenticated",
    twitter: "unauthenticated",
  })

  // Estado para mostrar el modal de verificación
  const [showVerificationModal, setShowVerificationModal] = useState(false)
  const [currentVerification, setCurrentVerification] = useState<"follow" | "like" | "share" | null>(null)
  const [selectedPlatform, setSelectedPlatform] = useState<SocialPlatform | null>(null)
  const [isGeneratingPDF, setIsGeneratingPDF] = useState(false)

  // Verificar si todos los items están verificados
  const allVerified = Object.values(verifiedActions).every(Boolean)

  // Verificar si al menos una plataforma está autenticada
  const isAnyAuthenticated = Object.values(authStatus).some((status) => status === "authenticated")

  // Efecto para lanzar confetti cuando se completan todas las acciones
  useEffect(() => {
    if (allVerified) {
      confetti({
        particleCount: 100,
        spread: 70,
        origin: { y: 0.6 },
      })
    }
  }, [allVerified])

  // Simular autenticación con una red social
  const handleSocialAuth = (platform: SocialPlatform) => {
    // Reemplazar con:
    return (
      <SocialAuth
        platform={platform}
        onSuccess={(userData) => {
          setAuthStatus((prev) => ({
            ...prev,
            [platform]: "authenticated",
          }))

          // Verificar seguimiento automáticamente
          if (currentVerification === "follow") {
            verifyFollowStatus(platform, userData.accessToken)
          }
        }}
        onError={(error) => {
          console.error("Authentication error:", error)
          setAuthStatus((prev) => ({
            ...prev,
            [platform]: "unauthenticated",
          }))
        }}
      />
    )
  }

  // Añadir función para verificar seguimiento real:
  const verifyFollowStatus = async (platform: SocialPlatform, accessToken: string) => {
    try {
      const response = await fetch("/api/verify-follow", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ platform, accessToken }),
      })

      const data = await response.json()

      if (data.isFollowing) {
        setVerifiedActions((prev) => ({
          ...prev,
          follow: true,
        }))
        setShowVerificationModal(false)
      } else {
        alert(
          "No pudimos verificar que estés siguiendo nuestra cuenta. Por favor, sigue nuestra cuenta e intenta nuevamente.",
        )
      }
    } catch (error) {
      console.error("Error verifying follow:", error)
    }
  }

  // Iniciar proceso de verificación
  const startVerification = (action: "follow" | "like" | "share") => {
    setCurrentVerification(action)
    setShowVerificationModal(true)
  }

  // Simular verificación de acción (like o compartir)
  const verifyAction = () => {
    if (!currentVerification || !selectedPlatform) return

    // Simulamos la verificación con un timeout
    setTimeout(() => {
      setVerifiedActions((prev) => ({
        ...prev,
        [currentVerification]: true,
      }))
      setShowVerificationModal(false)
      setSelectedPlatform(null)
    }, 1000)
  }

  // Generar y descargar PDF
  const generateAndDownloadPDF = () => {
    setIsGeneratingPDF(true)

    // Obtener plataforma autenticada
    const authenticatedPlatform = Object.entries(authStatus).find(
      ([_, status]) => status === "authenticated",
    )?.[0] as SocialPlatform

    setTimeout(() => {
      const userData = {
        platform: authenticatedPlatform || "Web",
        date: new Date().toLocaleDateString(),
      }

      const doc = generateMarketingGuidePDF(userData)
      doc.save("UGLY_Content_Guia_Exclusiva.pdf")

      // Registrar la descarga
      fetch("/api/record-download", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ platform: authenticatedPlatform }),
      })

      setIsGeneratingPDF(false)
    }, 2000)
  }

  return (
    <section className="py-16 md:py-24 bg-gradient-to-b from-black to-[#0a0a0a] relative overflow-hidden">
      {/* Elementos decorativos de fondo */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-10 left-10 w-40 h-40 rounded-full bg-blue-500 blur-3xl"></div>
        <div className="absolute bottom-10 right-10 w-60 h-60 rounded-full bg-purple-500 blur-3xl"></div>
      </div>

      <div className="container mx-auto max-w-5xl px-4 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className={`${bowlbyOne.className} text-3xl md:text-5xl text-white mb-4`}>
            JOIN THE <span className="text-[#0072FF]">UGLY COMMUNITY</span>
          </h2>
          <p className={`${inter.className} text-lg text-white/80 max-w-2xl mx-auto`}>
            Follow us on social media, like, share and comment to receive a special gift from our team!
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8 items-center">
          {/* Columna izquierda: Redes sociales */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="bg-white/5 backdrop-blur-sm rounded-xl p-6 md:p-8 border border-white/10"
          >
            <h3 className={`${bowlbyOne.className} text-xl md:text-2xl text-white mb-6`}>FOLLOW THE STEPS</h3>

            <div className="space-y-6">
              {/* Paso 1: Seguir */}
              <div
                className={`flex items-start gap-4 p-4 rounded-lg transition-colors ${
                  verifiedActions.follow
                    ? "bg-[#0072FF]/20 border border-[#0072FF]/30"
                    : "bg-white/5 border border-white/10 hover:bg-white/10"
                }`}
              >
                <div className="mt-1">
                  {verifiedActions.follow ? (
                    <div className="w-6 h-6 rounded-full bg-[#0072FF] flex items-center justify-center">
                      <Check size={14} className="text-white" />
                    </div>
                  ) : (
                    <div className="w-6 h-6 rounded-full border-2 border-white/40"></div>
                  )}
                </div>
                <div className="flex-1">
                  <h4 className={`${inter.className} font-medium text-white text-lg`}>Follow us</h4>
                  <p className={`${inter.className} text-white/70 text-sm mt-1`}>
                    Follow us on at least one of our social media platforms
                  </p>
                  <div className="flex gap-4 mt-4">
                    <a
                      href="#"
                      onClick={(e) => {
                        e.preventDefault()
                        if (!verifiedActions.follow) startVerification("follow")
                      }}
                      className="text-white hover:text-[#0072FF] transition-colors"
                    >
                      <Instagram size={24} />
                    </a>
                    <a
                      href="#"
                      onClick={(e) => {
                        e.preventDefault()
                        if (!verifiedActions.follow) startVerification("follow")
                      }}
                      className="text-white hover:text-[#0072FF] transition-colors"
                    >
                      <Facebook size={24} />
                    </a>
                    <a
                      href="#"
                      onClick={(e) => {
                        e.preventDefault()
                        if (!verifiedActions.follow) startVerification("follow")
                      }}
                      className="text-white hover:text-[#0072FF] transition-colors"
                    >
                      <Twitter size={24} />
                    </a>
                  </div>
                  {!verifiedActions.follow && (
                    <button
                      onClick={() => startVerification("follow")}
                      className="mt-4 bg-white/10 text-white text-sm py-2 px-4 rounded hover:bg-white/20 transition-colors"
                    >
                      Verify Follow
                    </button>
                  )}
                </div>
              </div>

              {/* Paso 2: Like y comentar */}
              <div
                className={`flex items-start gap-4 p-4 rounded-lg transition-colors ${
                  verifiedActions.like
                    ? "bg-[#0072FF]/20 border border-[#0072FF]/30"
                    : "bg-white/5 border border-white/10 hover:bg-white/10"
                }`}
              >
                <div className="mt-1">
                  {verifiedActions.like ? (
                    <div className="w-6 h-6 rounded-full bg-[#0072FF] flex items-center justify-center">
                      <Check size={14} className="text-white" />
                    </div>
                  ) : (
                    <div className="w-6 h-6 rounded-full border-2 border-white/40"></div>
                  )}
                </div>
                <div className="flex-1">
                  <h4 className={`${inter.className} font-medium text-white text-lg`}>Like & Comment</h4>
                  <p className={`${inter.className} text-white/70 text-sm mt-1`}>
                    Like and leave a comment on our latest post
                  </p>
                  {!verifiedActions.like && isAnyAuthenticated && (
                    <button
                      onClick={() => startVerification("like")}
                      className="mt-4 bg-white/10 text-white text-sm py-2 px-4 rounded hover:bg-white/20 transition-colors"
                    >
                      Verify Like & Comment
                    </button>
                  )}
                  {!verifiedActions.like && !isAnyAuthenticated && (
                    <p className={`${inter.className} text-white/50 text-xs mt-2 italic`}>
                      Please authenticate with a social platform first
                    </p>
                  )}
                </div>
              </div>

              {/* Paso 3: Compartir */}
              <div
                className={`flex items-start gap-4 p-4 rounded-lg transition-colors ${
                  verifiedActions.share
                    ? "bg-[#0072FF]/20 border border-[#0072FF]/30"
                    : "bg-white/5 border border-white/10 hover:bg-white/10"
                }`}
              >
                <div className="mt-1">
                  {verifiedActions.share ? (
                    <div className="w-6 h-6 rounded-full bg-[#0072FF] flex items-center justify-center">
                      <Check size={14} className="text-white" />
                    </div>
                  ) : (
                    <div className="w-6 h-6 rounded-full border-2 border-white/40"></div>
                  )}
                </div>
                <div className="flex-1">
                  <h4 className={`${inter.className} font-medium text-white text-lg`}>Share our content</h4>
                  <p className={`${inter.className} text-white/70 text-sm mt-1`}>
                    Share one of our posts on your social media
                  </p>
                  {!verifiedActions.share && isAnyAuthenticated && (
                    <button
                      onClick={() => startVerification("share")}
                      className="mt-4 bg-white/10 text-white text-sm py-2 px-4 rounded hover:bg-white/20 transition-colors"
                    >
                      Verify Share
                    </button>
                  )}
                  {!verifiedActions.share && !isAnyAuthenticated && (
                    <p className={`${inter.className} text-white/50 text-xs mt-2 italic`}>
                      Please authenticate with a social platform first
                    </p>
                  )}
                </div>
              </div>
            </div>
          </motion.div>

          {/* Columna derecha: Regalo */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="relative"
          >
            <AnimatePresence mode="wait">
              {!allVerified ? (
                <motion.div
                  key="gift-teaser"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="bg-gradient-to-br from-[#0072FF]/20 to-purple-500/20 backdrop-blur-sm rounded-xl p-6 md:p-8 border border-white/10 text-center"
                >
                  <div className="w-24 h-24 mx-auto bg-gradient-to-br from-[#0072FF] to-purple-500 rounded-full flex items-center justify-center mb-6">
                    <FileText size={40} className="text-white" />
                  </div>

                  <h3 className={`${bowlbyOne.className} text-xl md:text-2xl text-white mb-4`}>
                    UNLOCK YOUR SPECIAL GIFT
                  </h3>
                  <p className={`${inter.className} text-white/80 mb-6`}>
                    Complete all three steps to receive our exclusive Digital Marketing Guide with premium strategies!
                  </p>

                  <div className="w-full bg-white/10 h-4 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-gradient-to-r from-[#0072FF] to-purple-500 transition-all duration-500"
                      style={{
                        width: `${(Object.values(verifiedActions).filter(Boolean).length / 3) * 100}%`,
                      }}
                    ></div>
                  </div>
                  <p className={`${inter.className} text-white/60 text-sm mt-2`}>
                    {Object.values(verifiedActions).filter(Boolean).length} of 3 steps completed
                  </p>
                </motion.div>
              ) : (
                <motion.div
                  key="gift-revealed"
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  className="bg-gradient-to-br from-[#0072FF]/30 to-purple-500/30 backdrop-blur-sm rounded-xl p-6 md:p-8 border border-[#0072FF]/30 text-center"
                >
                  <div className="w-24 h-24 mx-auto bg-gradient-to-br from-[#0072FF] to-purple-500 rounded-full flex items-center justify-center mb-6 animate-pulse">
                    <FileText size={40} className="text-white" />
                  </div>

                  <h3 className={`${bowlbyOne.className} text-xl md:text-2xl text-white mb-4`}>CONGRATULATIONS!</h3>
                  <p className={`${inter.className} text-white/80 mb-6`}>
                    You've unlocked our exclusive Digital Marketing Guide with premium strategies and a special
                    discount!
                  </p>

                  <div className="bg-white/10 p-4 rounded-lg mb-6">
                    <div className="flex items-center justify-center">
                      <FileText size={24} className="text-white mr-2" />
                      <p className={`${inter.className} text-lg text-white`}>UGLY_Content_Guia_Exclusiva.pdf</p>
                    </div>
                    <p className={`${inter.className} text-sm text-white/60 mt-1`}>Size: 1.2 MB</p>
                  </div>

                  <button
                    onClick={generateAndDownloadPDF}
                    disabled={isGeneratingPDF}
                    className="bg-[#0072FF] text-white font-medium py-3 px-6 rounded-lg hover:bg-[#0058cc] transition-colors flex items-center justify-center gap-2 w-full disabled:opacity-70 disabled:cursor-not-allowed"
                  >
                    {isGeneratingPDF ? (
                      <>
                        <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                        Preparing PDF...
                      </>
                    ) : (
                      <>
                        <Download size={16} />
                        Download PDF Guide
                      </>
                    )}
                  </button>

                  <p className={`${inter.className} text-white/60 text-sm mt-4`}>
                    This guide includes exclusive marketing strategies and a special 20% discount code
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        </div>
      </div>

      {/* Modal de verificación */}
      {showVerificationModal && (
        <div className="fixed inset-0 bg-black/80 flex items-center justify-center z-50 p-4">
          <div className="bg-[#111] border border-white/10 rounded-xl p-6 max-w-md w-full">
            <div className="flex justify-between items-center mb-6">
              <h3 className={`${bowlbyOne.className} text-xl text-white`}>
                {currentVerification === "follow" && "Verify Follow"}
                {currentVerification === "like" && "Verify Like & Comment"}
                {currentVerification === "share" && "Verify Share"}
              </h3>
              <button onClick={() => setShowVerificationModal(false)} className="text-white/60 hover:text-white">
                <X size={20} />
              </button>
            </div>

            {currentVerification === "follow" && (
              <div className="space-y-4">
                <p className={`${inter.className} text-white/80`}>
                  Please authenticate with one of your social media accounts to verify that you're following us.
                </p>

                <div className="space-y-3">
                  {(() => handleSocialAuth("instagram"))()}

                  {(() => handleSocialAuth("facebook"))()}

                  {(() => handleSocialAuth("twitter"))()}
                </div>
              </div>
            )}

            {(currentVerification === "like" || currentVerification === "share") && (
              <div className="space-y-4">
                <p className={`${inter.className} text-white/80`}>
                  {currentVerification === "like" && "Select which platform you liked and commented on:"}
                  {currentVerification === "share" && "Select which platform you shared our content on:"}
                </p>

                <div className="space-y-3">
                  {Object.entries(authStatus).map(([platform, status]) => {
                    if (status !== "authenticated") return null

                    return (
                      <button
                        key={platform}
                        onClick={() => setSelectedPlatform(platform as SocialPlatform)}
                        className={`w-full flex items-center justify-between py-3 px-4 rounded-lg border transition-colors ${
                          selectedPlatform === platform
                            ? "bg-[#0072FF]/20 border-[#0072FF]/30 text-white"
                            : "border-white/20 text-white hover:bg-white/10"
                        }`}
                      >
                        <div className="flex items-center gap-3">
                          {platform === "instagram" && <Instagram size={20} />}
                          {platform === "facebook" && <Facebook size={20} />}
                          {platform === "twitter" && <Twitter size={20} />}
                          <span className="capitalize">{platform}</span>
                        </div>

                        {selectedPlatform === platform && (
                          <div className="w-5 h-5 rounded-full bg-[#0072FF] flex items-center justify-center">
                            <Check size={12} className="text-white" />
                          </div>
                        )}
                      </button>
                    )
                  })}
                </div>

                <button
                  onClick={verifyAction}
                  disabled={!selectedPlatform}
                  className={`w-full py-3 px-4 rounded-lg transition-colors ${
                    selectedPlatform
                      ? "bg-[#0072FF] text-white hover:bg-[#0058cc]"
                      : "bg-white/10 text-white/50 cursor-not-allowed"
                  }`}
                >
                  Verify
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </section>
  )
}
