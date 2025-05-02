"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs"
import type { Service } from "@/types/vendor"
import { ShoppingCart, Check, Video, Camera, Paintbrush, Megaphone, Code, Mic } from "lucide-react"

interface ServiceCatalogProps {
  addToCart: (service: Service, selectedOption: string) => void
}

// Datos de ejemplo para los servicios
const services: Service[] = [
  {
    id: "photo",
    name: "Fotografía Profesional",
    description: "Sesiones fotográficas de alta calidad para productos, eventos o retratos corporativos.",
    icon: <Camera className="h-8 w-8 text-blue-500" />,
    category: "visual",
    options: [
      { id: "photo-basic", name: "Básico (2 horas)", price: 299 },
      { id: "photo-standard", name: "Estándar (4 horas)", price: 499 },
      { id: "photo-premium", name: "Premium (8 horas)", price: 899 },
      { id: "photo-hourly", name: "Por hora ($75/hora)", price: 75, isHourly: true },
    ],
  },
  {
    id: "video",
    name: "Producción de Video",
    description: "Videos promocionales, corporativos o para redes sociales con edición profesional.",
    icon: <Video className="h-8 w-8 text-red-500" />,
    category: "visual",
    options: [
      { id: "video-basic", name: "Básico (1 minuto)", price: 599 },
      { id: "video-standard", name: "Estándar (2-3 minutos)", price: 999 },
      { id: "video-premium", name: "Premium (5+ minutos)", price: 1899 },
      { id: "video-hourly", name: "Por hora ($120/hora)", price: 120, isHourly: true },
    ],
  },
  {
    id: "design",
    name: "Diseño Gráfico",
    description: "Diseño de logotipos, materiales de marketing, y elementos visuales para tu marca.",
    icon: <Paintbrush className="h-8 w-8 text-purple-500" />,
    category: "design",
    options: [
      { id: "design-logo", name: "Logo + Identidad Básica", price: 499 },
      { id: "design-brand", name: "Identidad Completa", price: 899 },
      { id: "design-materials", name: "Materiales de Marketing", price: 699 },
      { id: "design-hourly", name: "Por hora ($85/hora)", price: 85, isHourly: true },
    ],
  },
  {
    id: "social",
    name: "Gestión de Redes Sociales",
    description: "Creación y programación de contenido para tus plataformas sociales.",
    icon: <Megaphone className="h-8 w-8 text-pink-500" />,
    category: "marketing",
    options: [
      { id: "social-basic", name: "Básico (12 posts/mes)", price: 399 },
      { id: "social-standard", name: "Estándar (20 posts/mes)", price: 699 },
      { id: "social-premium", name: "Premium (30 posts/mes)", price: 999 },
      { id: "social-hourly", name: "Por hora ($65/hora)", price: 65, isHourly: true },
    ],
  },
  {
    id: "web",
    name: "Desarrollo Web",
    description: "Sitios web profesionales, desde landing pages hasta tiendas en línea completas.",
    icon: <Code className="h-8 w-8 text-green-500" />,
    category: "digital",
    options: [
      { id: "web-landing", name: "Landing Page", price: 799 },
      { id: "web-business", name: "Sitio Corporativo", price: 1499 },
      { id: "web-ecommerce", name: "Tienda en Línea", price: 2499 },
      { id: "web-hourly", name: "Por hora ($95/hora)", price: 95, isHourly: true },
    ],
  },
  {
    id: "podcast",
    name: "Producción de Podcast",
    description: "Grabación, edición y distribución de episodios de podcast profesionales.",
    icon: <Mic className="h-8 w-8 text-yellow-500" />,
    category: "audio",
    options: [
      { id: "podcast-single", name: "Episodio Único", price: 299 },
      { id: "podcast-series", name: "Serie (4 episodios)", price: 999 },
      { id: "podcast-ongoing", name: "Producción Continua", price: 1499 },
      { id: "podcast-hourly", name: "Por hora ($80/hora)", price: 80, isHourly: true },
    ],
  },
]

export default function ServiceCatalog({ addToCart }: ServiceCatalogProps) {
  const [selectedOptions, setSelectedOptions] = useState<Record<string, string>>({})
  const [addedServices, setAddedServices] = useState<string[]>([])
  const [activeCategory, setActiveCategory] = useState<string>("all")

  const handleSelectOption = (serviceId: string, optionId: string) => {
    setSelectedOptions({
      ...selectedOptions,
      [serviceId]: optionId,
    })
  }

  const handleAddToCart = (service: Service) => {
    const selectedOption = selectedOptions[service.id] || service.options[0].id

    addToCart(service, selectedOption)

    // Marcar el servicio como añadido temporalmente
    setAddedServices([...addedServices, service.id])

    // Quitar la marca después de 2 segundos
    setTimeout(() => {
      setAddedServices(addedServices.filter((id) => id !== service.id))
    }, 2000)
  }

  // Filtrar servicios por categoría
  const filteredServices =
    activeCategory === "all" ? services : services.filter((service) => service.category === activeCategory)

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-xl font-bold text-gray-800">Catálogo de Servicios</h2>
      </div>

      <Tabs defaultValue="all" value={activeCategory} onValueChange={setActiveCategory} className="mb-6">
        <TabsList className="grid grid-cols-6 w-full max-w-3xl">
          <TabsTrigger value="all">Todos</TabsTrigger>
          <TabsTrigger value="visual">Visual</TabsTrigger>
          <TabsTrigger value="design">Diseño</TabsTrigger>
          <TabsTrigger value="marketing">Marketing</TabsTrigger>
          <TabsTrigger value="digital">Digital</TabsTrigger>
          <TabsTrigger value="audio">Audio</TabsTrigger>
        </TabsList>
      </Tabs>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredServices.map((service) => (
          <Card key={service.id} className="overflow-hidden">
            <CardHeader className="pb-4">
              <div className="flex justify-between items-start">
                <div className="bg-gray-100 p-3 rounded-lg">{service.icon}</div>
                <div className="text-sm font-medium text-gray-500 bg-gray-100 px-2 py-1 rounded">
                  Desde ${service.options[0].price}
                </div>
              </div>
              <CardTitle className="mt-4">{service.name}</CardTitle>
              <CardDescription>{service.description}</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="space-y-2">
                  <label htmlFor={`option-${service.id}`} className="block text-sm font-medium text-gray-700">
                    Selecciona una opción:
                  </label>
                  <Select
                    value={selectedOptions[service.id] || service.options[0].id}
                    onValueChange={(value) => handleSelectOption(service.id, value)}
                  >
                    <SelectTrigger id={`option-${service.id}`}>
                      <SelectValue placeholder="Selecciona una opción" />
                    </SelectTrigger>
                    <SelectContent>
                      {service.options.map((option) => (
                        <SelectItem key={option.id} value={option.id}>
                          {option.name} - ${option.price}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>
            </CardContent>
            <CardFooter>
              <Button
                onClick={() => handleAddToCart(service)}
                className={`w-full ${addedServices.includes(service.id) ? "bg-green-600 hover:bg-green-700" : "bg-cta hover:bg-[#0058cc]"}`}
              >
                {addedServices.includes(service.id) ? (
                  <span className="flex items-center gap-2">
                    <Check size={16} />
                    Añadido al carrito
                  </span>
                ) : (
                  <span className="flex items-center gap-2">
                    <ShoppingCart size={16} />
                    Añadir al carrito
                  </span>
                )}
              </Button>
            </CardFooter>
          </Card>
        ))}
      </div>
    </div>
  )
}
