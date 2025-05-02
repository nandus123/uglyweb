"use client"

import { useState, useRef, useEffect } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { bowlbyOne } from "@/app/fonts"
import Image from "next/image"
import { ArrowRight, Plus, Minus, Users, Lightbulb, Target, Zap } from "lucide-react"

// Definir los valores de la empresa
const companyValues = [
  {
    icon: <Lightbulb size={24} />,
    title: "Creativity",
    description: "We push boundaries and challenge conventional aesthetics to create distinctive visual experiences.",
  },
  {
    icon: <Target size={24} />,
    title: "Strategy",
    description: "Every visual decision is backed by strategic thinking aimed at achieving measurable results.",
  },
  {
    icon: <Users size={24} />,
    title: "Collaboration",
    description: "We work closely with our clients, treating them as partners in the creative process.",
  },
  {
    icon: <Zap size={24} />,
    title: "Innovation",
    description: "We constantly explore new technologies and techniques to keep our work fresh and impactful.",
  },
]

// Definir los hitos de la empresa
const companyMilestones = [
  {
    year: 2020,
    title: "Founded",
    description: "Ugly Studio was born from a desire to challenge conventional design aesthetics.",
    image: "/midnight-makers.png",
  },
  {
    year: 2021,
    title: "First Major Client",
    description: "Secured our first major client and expanded our team to meet growing demand.",
    image: "/professional-video-studio.png",
  },
  {
    year: 2022,
    title: "Studio Expansion",
    description: "Moved to a larger studio space and expanded our service offerings.",
    image: "/digital-workspace.png",
  },
  {
    year: 2023,
    title: "International Projects",
    description: "Started working with international clients and launched our online presence.",
    image: "/brand-identity-sketches.png",
  },
]

export default function AboutUglyInteractive() {
  const [activeTab, setActiveTab] = useState<"story" | "values" | "approach">("story")
  const [activeMilestone, setActiveMilestone] = useState(0)
  const [expandedValues, setExpandedValues] = useState<number[] | null>(null)
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 })
  const containerRef = useRef<HTMLDivElement>(null)

  // Efecto para seguir el cursor
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (!containerRef.current) return

      const rect = containerRef.current.getBoundingClientRect()
      setMousePosition({
        x: e.clientX - rect.left,
        y: e.clientY - rect.top,
      })
    }

    const container = containerRef.current
    if (container) {
      container.addEventListener("mousemove", handleMouseMove)
    }

    return () => {
      if (container) {
        container.removeEventListener("mousemove", handleMouseMove)
      }
    }
  }, [])

  // Función para alternar la expansión de los valores
  const toggleValueExpansion = (index: number) => {
    setExpandedValues((prev) => {
      if (prev === null) {
        return [index]
      }
      return prev.includes(index) ? prev.filter((i) => i !== index) : [...prev, index]
    })
  }

  // Función para avanzar al siguiente hito
  const nextMilestone = () => {
    setActiveMilestone((prev) => (prev + 1) % companyMilestones.length)
  }

  // Función para retroceder al hito anterior
  const prevMilestone = () => {
    setActiveMilestone((prev) => (prev - 1 + companyMilestones.length) % companyMilestones.length)
  }

  // Efecto para avanzar automáticamente los hitos cada 5 segundos
  useEffect(() => {
    const interval = setInterval(() => {
      if (activeTab === "story") {
        nextMilestone()
      }
    }, 5000)

    return () => clearInterval(interval)
  }, [activeTab, activeMilestone])

  return (
    <div className="py-12" ref={containerRef}>
      {/* Título con efecto de seguimiento del cursor */}
      <div className="relative mb-12">
        <h2 className={`${bowlbyOne.className} text-4xl md:text-5xl text-white tracking-tight inline-block`}>
          ABOUT UGLY
        </h2>

        {/* Reemplazar el círculo por el icono del logo */}
        <motion.div
          className="absolute pointer-events-none z-10"
          animate={{
            x: mousePosition.x - 24,
            y: mousePosition.y - 24,
          }}
          transition={{ type: "spring", damping: 10, stiffness: 100 }}
          style={{ width: "48px", height: "48px" }}
        >
          <Image
            src="/images/logo_ugly_isotipo.png"
            alt="Ugly Logo"
            width={48}
            height={48}
            className="object-contain mix-blend-difference"
          />
        </motion.div>
      </div>

      {/* Tabs de navegación */}
      <div className="flex border-b border-gray-800 mb-8">
        <button
          className={`px-4 py-3 font-medium text-sm transition-colors relative ${activeTab === "story" ? "text-[#E5FF52]" : "text-gray-400 hover:text-white"}`}
          onClick={() => setActiveTab("story")}
        >
          OUR STORY
          {activeTab === "story" && (
            <motion.div className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#E5FF52]" layoutId="activeTabIndicator" />
          )}
        </button>
        <button
          className={`px-4 py-3 font-medium text-sm transition-colors relative ${activeTab === "values" ? "text-[#E5FF52]" : "text-gray-400 hover:text-white"}`}
          onClick={() => setActiveTab("values")}
        >
          OUR VALUES
          {activeTab === "values" && (
            <motion.div className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#E5FF52]" layoutId="activeTabIndicator" />
          )}
        </button>
        <button
          className={`px-4 py-3 font-medium text-sm transition-colors relative ${activeTab === "approach" ? "text-[#E5FF52]" : "text-gray-400 hover:text-white"}`}
          onClick={() => setActiveTab("approach")}
        >
          OUR APPROACH
          {activeTab === "approach" && (
            <motion.div className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#E5FF52]" layoutId="activeTabIndicator" />
          )}
        </button>
      </div>

      {/* Contenido de las tabs */}
      <AnimatePresence mode="wait">
        {activeTab === "story" && (
          <motion.div
            key="story"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            className="min-h-[400px]"
          >
            <div className="flex flex-col md:flex-row gap-8">
              {/* Timeline interactivo */}
              <div className="w-full md:w-1/2">
                <div className="relative">
                  {/* Línea de tiempo */}
                  <div className="absolute left-2.5 top-0 bottom-0 w-px bg-gray-800" />

                  {/* Hitos */}
                  {companyMilestones.map((milestone, index) => (
                    <div
                      key={index}
                      className={`relative pl-10 pb-8 cursor-pointer transition-all ${index === activeMilestone ? "opacity-100" : "opacity-50 hover:opacity-70"}`}
                      onClick={() => setActiveMilestone(index)}
                    >
                      {/* Círculo indicador */}
                      <div
                        className={`absolute left-0 top-1 w-5 h-5 rounded-full border-2 ${index === activeMilestone ? "border-[#E5FF52] bg-black" : "border-gray-700 bg-black"}`}
                      />

                      {/* Año */}
                      <div
                        className={`text-sm font-mono ${index === activeMilestone ? "text-[#E5FF52]" : "text-gray-500"}`}
                      >
                        {milestone.year}
                      </div>

                      {/* Título */}
                      <h3
                        className={`${bowlbyOne.className} text-xl ${index === activeMilestone ? "text-white" : "text-gray-400"}`}
                      >
                        {milestone.title}
                      </h3>

                      {/* Descripción (solo visible para el hito activo) */}
                      {index === activeMilestone && (
                        <motion.p
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: "auto" }}
                          className="text-gray-400 text-sm mt-2"
                        >
                          {milestone.description}
                        </motion.p>
                      )}
                    </div>
                  ))}
                </div>
              </div>

              {/* Imagen del hito activo */}
              <div className="w-full md:w-1/2">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeMilestone}
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.9 }}
                    transition={{ duration: 0.5 }}
                    className="relative h-[300px] md:h-[400px] rounded-lg overflow-hidden"
                  >
                    <Image
                      src={companyMilestones[activeMilestone].image || "/placeholder.svg"}
                      alt={companyMilestones[activeMilestone].title}
                      fill
                      className="object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />

                    {/* Controles de navegación */}
                    <div className="absolute bottom-4 right-4 flex gap-2">
                      <button
                        onClick={prevMilestone}
                        className="w-10 h-10 rounded-full bg-black/50 flex items-center justify-center text-white hover:bg-black/70 transition-colors"
                      >
                        <ArrowRight size={18} className="rotate-180" />
                      </button>
                      <button
                        onClick={nextMilestone}
                        className="w-10 h-10 rounded-full bg-black/50 flex items-center justify-center text-white hover:bg-black/70 transition-colors"
                      >
                        <ArrowRight size={18} />
                      </button>
                    </div>
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>
          </motion.div>
        )}

        {activeTab === "values" && (
          <motion.div
            key="values"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            className="min-h-[400px]"
          >
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {companyValues.map((value, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className={`bg-gray-900 rounded-lg p-6 cursor-pointer transition-all hover:bg-gray-800 ${expandedValues !== null && expandedValues.includes(index) ? "border-l-4 border-[#E5FF52]" : ""}`}
                  onClick={() => toggleValueExpansion(index)}
                >
                  <div className="flex justify-between items-start">
                    <div className="flex items-center gap-3">
                      <div className="text-[#E5FF52]">{value.icon}</div>
                      <h3 className={`${bowlbyOne.className} text-xl text-white`}>{value.title}</h3>
                    </div>
                    <button className="text-gray-400 hover:text-white transition-colors">
                      {expandedValues !== null && expandedValues.includes(index) ? (
                        <Minus size={18} />
                      ) : (
                        <Plus size={18} />
                      )}
                    </button>
                  </div>

                  <AnimatePresence>
                    {expandedValues !== null && expandedValues.includes(index) && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.3 }}
                        className="mt-4 overflow-hidden"
                      >
                        <p className="text-gray-300 text-sm">{value.description}</p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              ))}
            </div>
          </motion.div>
        )}

        {activeTab === "approach" && (
          <motion.div
            key="approach"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            className="min-h-[400px]"
          >
            <div className="relative">
              {/* Fondo interactivo */}
              <div className="absolute inset-0 overflow-hidden pointer-events-none">
                <motion.div
                  className="absolute w-64 h-64 rounded-full bg-[#E5FF52]/10 blur-3xl"
                  animate={{
                    x: mousePosition.x - 128,
                    y: mousePosition.y - 128,
                  }}
                  transition={{ type: "spring", damping: 25, stiffness: 50 }}
                />
              </div>

              {/* Contenido */}
              <div className="relative z-10">
                <div className="flex flex-col md:flex-row gap-12">
                  <div className="w-full md:w-1/2">
                    <h3 className={`${bowlbyOne.className} text-2xl text-white mb-6`}>Our Creative Process</h3>

                    <div className="space-y-8">
                      {/* Paso 1 */}
                      <motion.div
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.1 }}
                        className="relative pl-12"
                      >
                        <div className="absolute left-0 top-0 w-8 h-8 rounded-full bg-[#E5FF52] text-black flex items-center justify-center font-bold">
                          1
                        </div>
                        <h4 className="text-white font-medium text-lg mb-2">Discovery</h4>
                        <p className="text-gray-400 text-sm">
                          We immerse ourselves in your brand, audience, and objectives to understand what makes you
                          unique. This phase involves research, interviews, and collaborative workshops.
                        </p>
                      </motion.div>

                      {/* Paso 2 */}
                      <motion.div
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.2 }}
                        className="relative pl-12"
                      >
                        <div className="absolute left-0 top-0 w-8 h-8 rounded-full bg-[#E5FF52] text-black flex items-center justify-center font-bold">
                          2
                        </div>
                        <h4 className="text-white font-medium text-lg mb-2">Concept Development</h4>
                        <p className="text-gray-400 text-sm">
                          We explore multiple creative directions to find the most impactful visual approach. We present
                          concepts that challenge expectations while meeting strategic objectives.
                        </p>
                      </motion.div>

                      {/* Paso 3 */}
                      <motion.div
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.3 }}
                        className="relative pl-12"
                      >
                        <div className="absolute left-0 top-0 w-8 h-8 rounded-full bg-[#E5FF52] text-black flex items-center justify-center font-bold">
                          3
                        </div>
                        <h4 className="text-white font-medium text-lg mb-2">Creation & Refinement</h4>
                        <p className="text-gray-400 text-sm">
                          We bring concepts to life with meticulous attention to detail and collaborative feedback. This
                          iterative process ensures the final product exceeds expectations.
                        </p>
                      </motion.div>

                      {/* Paso 4 */}
                      <motion.div
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.4 }}
                        className="relative pl-12"
                      >
                        <div className="absolute left-0 top-0 w-8 h-8 rounded-full bg-[#E5FF52] text-black flex items-center justify-center font-bold">
                          4
                        </div>
                        <h4 className="text-white font-medium text-lg mb-2">Delivery & Support</h4>
                        <p className="text-gray-400 text-sm">
                          We provide final assets optimized for all platforms and ongoing support as needed. Our
                          relationship continues beyond project completion.
                        </p>
                      </motion.div>
                    </div>
                  </div>

                  <div className="w-full md:w-1/2">
                    <div className="relative h-[400px] rounded-lg overflow-hidden group">
                      <Image
                        src="/whiteboard-strategy-session.png"
                        alt="Our creative process"
                        fill
                        className="object-cover transition-transform duration-700 group-hover:scale-110"
                      />

                      {/* Overlay interactivo */}
                      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent flex items-end">
                        <div className="p-6">
                          <h3 className={`${bowlbyOne.className} text-2xl text-white mb-3`}>Why Our Approach Works</h3>
                          <p className="text-gray-300 text-sm mb-4">
                            Our process combines strategic thinking with creative exploration, ensuring that every
                            visual decision serves a purpose. We believe in collaboration, transparency, and pushing
                            boundaries.
                          </p>
                          <motion.button
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            className="bg-[#E5FF52] text-black px-6 py-3 rounded-full font-medium text-sm flex items-center gap-2"
                          >
                            Start Your Project <ArrowRight size={16} />
                          </motion.button>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
