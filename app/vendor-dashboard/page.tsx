"use client"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import { bowlbyOne } from "@/app/fonts"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import ClientForm from "@/components/vendor/ClientForm"
import ServiceCatalog from "@/components/vendor/ServiceCatalog"
import QuoteCart from "@/components/vendor/QuoteCart"
import ContractOptions from "@/components/vendor/ContractOptions"
import { Button } from "@/components/ui/button"
import { LogOut, ShoppingCart, FileText, Send } from "lucide-react"
import type { Client, Service, CartItem, ContractType } from "@/types/vendor"

export default function VendorDashboard() {
  const [client, setClient] = useState<Client>({
    name: "",
    phone: "",
    email: "",
    businessName: "",
    notes: "",
  })

  const [cartItems, setCartItems] = useState<CartItem[]>([])
  const [contractType, setContractType] = useState<ContractType>("1year")
  const [activeTab, setActiveTab] = useState("client")
  const [isGeneratingPDF, setIsGeneratingPDF] = useState(false)
  const [isAuthenticated, setIsAuthenticated] = useState(false)
  const router = useRouter()

  // Verificar autenticación al cargar la página
  useEffect(() => {
    const checkAuth = () => {
      const isAuth = sessionStorage.getItem("vendorAuthenticated") === "true"
      setIsAuthenticated(isAuth)

      if (!isAuth) {
        router.push("/")
      }
    }

    checkAuth()
  }, [router])

  // Función para agregar un servicio al carrito
  const addToCart = (service: Service, selectedOption: string) => {
    const existingItemIndex = cartItems.findIndex(
      (item) => item.service.id === service.id && item.selectedOption === selectedOption,
    )

    if (existingItemIndex >= 0) {
      // Si el servicio ya está en el carrito, incrementar la cantidad
      const updatedItems = [...cartItems]
      updatedItems[existingItemIndex].quantity += 1
      setCartItems(updatedItems)
    } else {
      // Si es un nuevo servicio, agregarlo al carrito
      setCartItems([
        ...cartItems,
        {
          service,
          selectedOption,
          quantity: 1,
          price: service.options.find((opt) => opt.id === selectedOption)?.price || 0,
        },
      ])
    }

    // Cambiar automáticamente a la pestaña del carrito
    setActiveTab("cart")
  }

  // Función para eliminar un ítem del carrito
  const removeFromCart = (index: number) => {
    const newItems = [...cartItems]
    newItems.splice(index, 1)
    setCartItems(newItems)
  }

  // Función para actualizar la cantidad de un ítem
  const updateQuantity = (index: number, quantity: number) => {
    if (quantity < 1) return

    const newItems = [...cartItems]
    newItems[index].quantity = quantity
    setCartItems(newItems)
  }

  // Función para generar y descargar el PDF
  const generatePDF = async () => {
    setIsGeneratingPDF(true)

    try {
      // Aquí iría la lógica para generar el PDF
      // Por ahora, simularemos una demora
      await new Promise((resolve) => setTimeout(resolve, 1500))

      alert("PDF generado correctamente. En una implementación real, aquí se descargaría el archivo.")
    } catch (error) {
      console.error("Error al generar el PDF:", error)
      alert("Hubo un error al generar el PDF. Por favor, inténtalo de nuevo.")
    } finally {
      setIsGeneratingPDF(false)
    }
  }

  // Función para enviar por email
  const sendByEmail = async () => {
    if (!client.email) {
      alert("Por favor, ingresa el email del cliente en la sección de datos del cliente.")
      setActiveTab("client")
      return
    }

    try {
      // Aquí iría la lógica para enviar el email
      await new Promise((resolve) => setTimeout(resolve, 1000))

      alert(`Cotización enviada correctamente a ${client.email}`)
    } catch (error) {
      console.error("Error al enviar el email:", error)
      alert("Hubo un error al enviar el email. Por favor, inténtalo de nuevo.")
    }
  }

  // Función para enviar por WhatsApp
  const sendByWhatsApp = () => {
    if (!client.phone) {
      alert("Por favor, ingresa el número de teléfono del cliente en la sección de datos del cliente.")
      setActiveTab("client")
      return
    }

    // Crear el mensaje para WhatsApp
    let message = `*Cotización para ${client.name || "Cliente"}*\n\n`

    if (client.businessName) {
      message += `*Empresa:* ${client.businessName}\n\n`
    }

    message += "*Servicios seleccionados:*\n"

    let total = 0
    cartItems.forEach((item) => {
      const optionName = item.service.options.find((opt) => opt.id === item.selectedOption)?.name || ""
      const itemTotal = item.price * item.quantity
      total += itemTotal

      message += `- ${item.service.name} (${optionName}): $${item.price} x ${item.quantity} = $${itemTotal}\n`
    })

    message += `\n*Total:* $${total}\n\n`
    message += `*Contrato:* ${contractType === "1year" ? "1 año" : contractType === "2year" ? "2 años" : "3 años"}\n\n`

    if (client.notes) {
      message += `*Notas:* ${client.notes}\n\n`
    }

    message += "Para más información, contáctanos."

    // Abrir WhatsApp con el mensaje
    const encodedMessage = encodeURIComponent(message)
    const phoneNumber = client.phone.replace(/\D/g, "") // Eliminar caracteres no numéricos
    window.open(`https://wa.me/${phoneNumber}?text=${encodedMessage}`, "_blank")
  }

  // Función para cerrar sesión
  const logout = () => {
    sessionStorage.removeItem("vendorAuthenticated")
    router.push("/")
  }

  if (!isAuthenticated) {
    return <div className="min-h-screen flex items-center justify-center">Verificando autenticación...</div>
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white border-b border-gray-200 sticky top-0 z-10">
        <div className="container mx-auto max-w-6xl px-4 py-4">
          <div className="flex justify-between items-center">
            <div className="flex items-center gap-3">
              <h1 className={`${bowlbyOne.className} text-2xl text-title`}>Panel de Vendedor</h1>
              <span className="bg-green-100 text-green-800 text-xs font-medium px-2.5 py-0.5 rounded">
                Sesión activa
              </span>
            </div>

            <Button variant="outline" size="sm" onClick={logout} className="flex items-center gap-2">
              <LogOut size={16} />
              Cerrar sesión
            </Button>
          </div>
        </div>
      </header>

      {/* Main content */}
      <main className="container mx-auto max-w-6xl px-4 py-8">
        <Tabs value={activeTab} onValueChange={setActiveTab}>
          <div className="flex justify-between items-center mb-6">
            <TabsList className="grid grid-cols-4 w-full max-w-2xl">
              <TabsTrigger value="client">Datos del Cliente</TabsTrigger>
              <TabsTrigger value="services">Servicios</TabsTrigger>
              <TabsTrigger value="cart" className="relative">
                Carrito
                {cartItems.length > 0 && (
                  <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                    {cartItems.length}
                  </span>
                )}
              </TabsTrigger>
              <TabsTrigger value="contract">Contrato</TabsTrigger>
            </TabsList>

            <div className="flex gap-2">
              <Button
                variant="outline"
                size="sm"
                onClick={generatePDF}
                disabled={isGeneratingPDF || cartItems.length === 0}
                className="flex items-center gap-2"
              >
                {isGeneratingPDF ? (
                  <>
                    <div className="animate-spin rounded-full h-4 w-4 border-2 border-gray-500 border-t-transparent"></div>
                    Generando...
                  </>
                ) : (
                  <>
                    <FileText size={16} />
                    Generar PDF
                  </>
                )}
              </Button>

              <Button
                variant="outline"
                size="sm"
                onClick={sendByEmail}
                disabled={cartItems.length === 0 || !client.email}
                className="flex items-center gap-2"
              >
                <Send size={16} />
                Enviar por Email
              </Button>

              <Button
                variant="default"
                size="sm"
                onClick={sendByWhatsApp}
                disabled={cartItems.length === 0 || !client.phone}
                className="flex items-center gap-2 bg-[#25D366] hover:bg-[#128C7E]"
              >
                <svg viewBox="0 0 32 32" width="16" height="16" fill="currentColor">
                  <path d="M16.004 0h-.008C7.174 0 0 7.176 0 16c0 3.5 1.128 6.744 3.046 9.378l-2 5.977 6.233-1.954C9.91 31.062 12.814 32 16.004 32 24.832 32 32 24.822 32 16S24.832 0 16.004 0z" />
                </svg>
                Enviar por WhatsApp
              </Button>
            </div>
          </div>

          <div className="bg-white rounded-lg border border-gray-200 shadow-sm p-6">
            <TabsContent value="client">
              <ClientForm client={client} setClient={setClient} />
            </TabsContent>

            <TabsContent value="services">
              <ServiceCatalog addToCart={addToCart} />
            </TabsContent>

            <TabsContent value="cart">
              <QuoteCart items={cartItems} removeFromCart={removeFromCart} updateQuantity={updateQuantity} />
            </TabsContent>

            <TabsContent value="contract">
              <ContractOptions contractType={contractType} setContractType={setContractType} />
            </TabsContent>
          </div>
        </Tabs>

        {/* Resumen flotante */}
        {cartItems.length > 0 && (
          <div className="fixed bottom-4 right-4 bg-white rounded-lg shadow-lg p-4 border border-gray-200 w-64">
            <div className="flex items-center justify-between mb-2">
              <h3 className="font-bold text-gray-800 flex items-center gap-2">
                <ShoppingCart size={16} />
                Resumen
              </h3>
              <span className="text-sm text-gray-500">{cartItems.length} servicios</span>
            </div>

            <div className="text-sm text-gray-600 mb-2">
              {client.name ? (
                <p className="truncate">Cliente: {client.name}</p>
              ) : (
                <p className="text-amber-600">⚠️ Datos de cliente incompletos</p>
              )}
            </div>

            <div className="border-t border-gray-200 pt-2 mt-2">
              <div className="flex justify-between font-bold">
                <span>Total:</span>
                <span>${cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0)}</span>
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  )
}
