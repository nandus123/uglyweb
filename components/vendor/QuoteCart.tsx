"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import type { CartItem } from "@/types/vendor"
import { Trash2, Plus, Minus, Calculator } from "lucide-react"

interface QuoteCartProps {
  items: CartItem[]
  removeFromCart: (index: number) => void
  updateQuantity: (index: number, quantity: number) => void
}

export default function QuoteCart({ items, removeFromCart, updateQuantity }: QuoteCartProps) {
  const [discount, setDiscount] = useState<number>(0)
  const [discountType, setDiscountType] = useState<"percentage" | "fixed">("percentage")

  // Calcular subtotal
  const subtotal = items.reduce((sum, item) => sum + item.price * item.quantity, 0)

  // Calcular descuento
  const discountAmount = discountType === "percentage" ? (subtotal * discount) / 100 : discount

  // Calcular total
  const total = subtotal - discountAmount

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-xl font-bold text-gray-800">Carrito de Cotización</h2>

        <div className="text-sm text-gray-500">
          {items.length} {items.length === 1 ? "servicio" : "servicios"} en el carrito
        </div>
      </div>

      {items.length === 0 ? (
        <div className="text-center py-12 bg-gray-50 rounded-lg border border-gray-200">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-gray-100 mb-4">
            <ShoppingCart size={24} className="text-gray-400" />
          </div>
          <h3 className="text-lg font-medium text-gray-900 mb-2">Tu carrito está vacío</h3>
          <p className="text-gray-500 max-w-md mx-auto">
            Agrega servicios desde la sección de catálogo para crear una cotización para tu cliente.
          </p>
        </div>
      ) : (
        <>
          <div className="border rounded-lg overflow-hidden mb-6">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th
                    scope="col"
                    className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"
                  >
                    Servicio
                  </th>
                  <th
                    scope="col"
                    className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"
                  >
                    Opción
                  </th>
                  <th
                    scope="col"
                    className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"
                  >
                    Precio
                  </th>
                  <th
                    scope="col"
                    className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"
                  >
                    Cantidad
                  </th>
                  <th
                    scope="col"
                    className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"
                  >
                    Total
                  </th>
                  <th
                    scope="col"
                    className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider"
                  >
                    Acciones
                  </th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {items.map((item, index) => {
                  const option = item.service.options.find((opt) => opt.id === item.selectedOption)
                  const isHourly = option?.isHourly || false

                  return (
                    <tr key={`${item.service.id}-${item.selectedOption}-${index}`}>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="text-sm font-medium text-gray-900">{item.service.name}</div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="text-sm text-gray-500">{option?.name}</div>
                        {isHourly && <div className="text-xs text-blue-600 font-medium mt-1">Tarifa por hora</div>}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="text-sm text-gray-900">
                          ${item.price}
                          {isHourly && "/hora"}
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="flex items-center space-x-2">
                          <Button
                            variant="outline"
                            size="icon"
                            className="h-8 w-8"
                            onClick={() => updateQuantity(index, item.quantity - 1)}
                            disabled={item.quantity <= 1}
                          >
                            <Minus size={14} />
                          </Button>

                          <Input
                            type="number"
                            min="1"
                            value={item.quantity}
                            onChange={(e) => updateQuantity(index, Number.parseInt(e.target.value) || 1)}
                            className="w-16 h-8 text-center"
                          />

                          <Button
                            variant="outline"
                            size="icon"
                            className="h-8 w-8"
                            onClick={() => updateQuantity(index, item.quantity + 1)}
                          >
                            <Plus size={14} />
                          </Button>
                        </div>
                        {isHourly && (
                          <div className="text-xs text-gray-500 mt-1">
                            {item.quantity} {item.quantity === 1 ? "hora" : "horas"}
                          </div>
                        )}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="text-sm font-medium text-gray-900">
                          ${(item.price * item.quantity).toFixed(2)}
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-right">
                        <Button
                          variant="ghost"
                          size="icon"
                          onClick={() => removeFromCart(index)}
                          className="text-red-500 hover:text-red-700 hover:bg-red-50"
                        >
                          <Trash2 size={16} />
                        </Button>
                      </td>
                    </tr>
                  )
                })}
              </tbody>
            </table>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Descuento */}
            <div className="bg-gray-50 p-6 rounded-lg border border-gray-200">
              <h3 className="text-lg font-medium text-gray-900 mb-4 flex items-center gap-2">
                <Calculator size={18} />
                Aplicar Descuento
              </h3>

              <div className="space-y-4">
                <div className="flex items-center space-x-2">
                  <input
                    type="radio"
                    id="percentage"
                    checked={discountType === "percentage"}
                    onChange={() => setDiscountType("percentage")}
                    className="h-4 w-4 text-blue-600"
                  />
                  <label htmlFor="percentage" className="text-sm text-gray-700">
                    Porcentaje (%)
                  </label>

                  <input
                    type="radio"
                    id="fixed"
                    checked={discountType === "fixed"}
                    onChange={() => setDiscountType("fixed")}
                    className="h-4 w-4 text-blue-600 ml-4"
                  />
                  <label htmlFor="fixed" className="text-sm text-gray-700">
                    Monto Fijo ($)
                  </label>
                </div>

                <div className="flex items-center space-x-2">
                  <Input
                    type="number"
                    min="0"
                    value={discount}
                    onChange={(e) => setDiscount(Number.parseFloat(e.target.value) || 0)}
                    className="w-full"
                    placeholder={discountType === "percentage" ? "Ej: 10 para 10%" : "Ej: 50 para $50"}
                  />

                  <span className="text-lg font-medium text-gray-700">{discountType === "percentage" ? "%" : "$"}</span>
                </div>

                {discount > 0 && (
                  <div className="text-sm text-green-600">Descuento aplicado: ${discountAmount.toFixed(2)}</div>
                )}
              </div>
            </div>

            {/* Resumen */}
            <div className="bg-gray-50 p-6 rounded-lg border border-gray-200">
              <h3 className="text-lg font-medium text-gray-900 mb-4">Resumen de la Cotización</h3>

              <div className="space-y-3">
                <div className="flex justify-between">
                  <span className="text-gray-600">Subtotal:</span>
                  <span className="font-medium">${subtotal.toFixed(2)}</span>
                </div>

                {discount > 0 && (
                  <div className="flex justify-between text-green-600">
                    <span>Descuento {discountType === "percentage" ? `(${discount}%)` : ""}:</span>
                    <span>-${discountAmount.toFixed(2)}</span>
                  </div>
                )}

                <div className="border-t border-gray-200 pt-3 mt-3">
                  <div className="flex justify-between text-lg font-bold">
                    <span>Total:</span>
                    <span>${total.toFixed(2)}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </>
      )}
    </div>
  )
}

// Importar el ícono de ShoppingCart que faltaba
import { ShoppingCart } from "lucide-react"
