"use client"

import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Label } from "@/components/ui/label"
import { Button } from "@/components/ui/button"
import type { ContractType } from "@/types/vendor"
import { FileText, Download, Calendar, CheckCircle } from "lucide-react"

interface ContractOptionsProps {
  contractType: ContractType
  setContractType: (type: ContractType) => void
}

export default function ContractOptions({ contractType, setContractType }: ContractOptionsProps) {
  const handleDownloadTemplate = (type: ContractType) => {
    // En una implementación real, aquí se descargaría el archivo
    alert(`Descargando plantilla de contrato de ${type === "1year" ? "1 año" : type === "2year" ? "2 años" : "3 años"}`)
  }

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-xl font-bold text-gray-800">Opciones de Contrato</h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div>
          <h3 className="text-lg font-medium text-gray-900 mb-4 flex items-center gap-2">
            <Calendar size={18} />
            Duración del Contrato
          </h3>

          <RadioGroup
            value={contractType}
            onValueChange={(value) => setContractType(value as ContractType)}
            className="space-y-4"
          >
            <div className="flex items-start space-x-2">
              <RadioGroupItem value="1year" id="1year" className="mt-1" />
              <div className="grid gap-1.5">
                <Label htmlFor="1year" className="font-medium">
                  Contrato de 1 Año
                </Label>
                <p className="text-sm text-gray-500">
                  Ideal para proyectos a corto plazo o clientes que desean probar nuestros servicios.
                </p>
              </div>
            </div>

            <div className="flex items-start space-x-2">
              <RadioGroupItem value="2year" id="2year" className="mt-1" />
              <div className="grid gap-1.5">
                <Label htmlFor="2year" className="font-medium">
                  Contrato de 2 Años
                </Label>
                <p className="text-sm text-gray-500">
                  Opción equilibrada con descuentos adicionales y mayor estabilidad.
                </p>
                <div className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800">
                  5% de descuento adicional
                </div>
              </div>
            </div>

            <div className="flex items-start space-x-2">
              <RadioGroupItem value="3year" id="3year" className="mt-1" />
              <div className="grid gap-1.5">
                <Label htmlFor="3year" className="font-medium">
                  Contrato de 3 Años
                </Label>
                <p className="text-sm text-gray-500">
                  Mejor valor a largo plazo con máximos descuentos y beneficios exclusivos.
                </p>
                <div className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800">
                  10% de descuento adicional
                </div>
              </div>
            </div>
          </RadioGroup>

          <div className="mt-6">
            <Button
              variant="outline"
              onClick={() => handleDownloadTemplate(contractType)}
              className="flex items-center gap-2"
            >
              <Download size={16} />
              Descargar Plantilla
            </Button>
          </div>
        </div>

        <div className="bg-gray-50 p-6 rounded-lg border border-gray-200">
          <h3 className="text-lg font-medium text-gray-900 mb-4 flex items-center gap-2">
            <FileText size={18} />
            Detalles del Contrato
          </h3>

          <div className="space-y-4">
            <h4 className="font-medium text-gray-800">
              {contractType === "1year"
                ? "Contrato de 1 Año"
                : contractType === "2year"
                  ? "Contrato de 2 Años"
                  : "Contrato de 3 Años"}
            </h4>

            <ul className="space-y-2">
              <li className="flex items-start gap-2">
                <CheckCircle size={16} className="text-green-500 mt-1 flex-shrink-0" />
                <span className="text-sm text-gray-600">
                  {contractType === "1year"
                    ? "Renovación anual con revisión de precios"
                    : contractType === "2year"
                      ? "Precios bloqueados por 2 años completos"
                      : "Precios garantizados durante todo el período de 3 años"}
                </span>
              </li>

              <li className="flex items-start gap-2">
                <CheckCircle size={16} className="text-green-500 mt-1 flex-shrink-0" />
                <span className="text-sm text-gray-600">
                  {contractType === "1year"
                    ? "Soporte estándar en horario laboral"
                    : contractType === "2year"
                      ? "Soporte prioritario en horario extendido"
                      : "Soporte VIP 24/7 con tiempo de respuesta garantizado"}
                </span>
              </li>

              <li className="flex items-start gap-2">
                <CheckCircle size={16} className="text-green-500 mt-1 flex-shrink-0" />
                <span className="text-sm text-gray-600">
                  {contractType === "1year"
                    ? "Revisiones limitadas por entregable"
                    : contractType === "2year"
                      ? "Revisiones ilimitadas durante el proceso"
                      : "Revisiones ilimitadas y actualizaciones anuales sin costo"}
                </span>
              </li>

              <li className="flex items-start gap-2">
                <CheckCircle size={16} className="text-green-500 mt-1 flex-shrink-0" />
                <span className="text-sm text-gray-600">
                  {contractType === "1year"
                    ? "Cancelación con 30 días de aviso"
                    : contractType === "2year"
                      ? "Opción de actualizar a plan superior sin penalización"
                      : "Garantía de satisfacción con devolución parcial"}
                </span>
              </li>

              {(contractType === "2year" || contractType === "3year") && (
                <li className="flex items-start gap-2">
                  <CheckCircle size={16} className="text-green-500 mt-1 flex-shrink-0" />
                  <span className="text-sm text-gray-600">
                    {contractType === "2year"
                      ? "Descuento del 5% en todos los servicios adicionales"
                      : "Descuento del 10% en todos los servicios adicionales"}
                  </span>
                </li>
              )}

              {contractType === "3year" && (
                <li className="flex items-start gap-2">
                  <CheckCircle size={16} className="text-green-500 mt-1 flex-shrink-0" />
                  <span className="text-sm text-gray-600">Sesión estratégica anual con nuestro equipo creativo</span>
                </li>
              )}
            </ul>

            <div className="mt-4 pt-4 border-t border-gray-200">
              <p className="text-sm text-gray-500">
                Todos los contratos incluyen cláusulas de confidencialidad, propiedad intelectual y términos de pago.
                Consulta con nuestro equipo legal para adaptaciones específicas.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
