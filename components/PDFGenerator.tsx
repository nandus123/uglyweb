"use client"

import { useRef } from "react"
import { Button } from "@/components/ui/button"
import type { Client, CartItem, ContractType } from "@/types/vendor"
import { FileText, Download } from "lucide-react"
import { jsPDF } from "jspdf"
import "jspdf-autotable"

interface PDFGeneratorProps {
  client: Client
  items: CartItem[]
  contractType: ContractType
  discount: number
  discountType: "percentage" | "fixed"
}

export default function PDFGenerator({ client, items, contractType, discount, discountType }: PDFGeneratorProps) {
  const pdfRef = useRef<HTMLDivElement>(null)

  const generatePDF = () => {
    // Crear una nueva instancia de jsPDF
    const doc = new jsPDF()

    // Añadir logo y título
    doc.setFontSize(20)
    doc.setTextColor(0, 0, 0)
    doc.text("UGLY Content", 105, 20, { align: "center" })

    doc.setFontSize(14)
    doc.text("Cotización de Servicios", 105, 30, { align: "center" })

    // Fecha actual
    const today = new Date()
    doc.setFontSize(10)
    doc.setTextColor(100, 100, 100)
    doc.text(`Fecha: ${today.toLocaleDateString()}`, 20, 40)

    // Información del cliente
    doc.setFontSize(12)
    doc.setTextColor(0, 0, 0)
    doc.text("Información del Cliente", 20, 50)

    doc.setFontSize(10)
    doc.text(`Nombre: ${client.name}`, 20, 60)
    doc.text(`Email: ${client.email}`, 20, 65)
    doc.text(`Teléfono: ${client.phone}`, 20, 70)

    if (client.businessName) {
      doc.text(`Empresa: ${client.businessName}`, 20, 75)
    }

    // Tabla de servicios
    doc.setFontSize(12)
    doc.text("Servicios Seleccionados", 20, 90)

    const tableColumn = ["Servicio", "Opción", "Precio", "Cantidad", "Total"]
    const tableRows: any[] = []

    let subtotal = 0

    items.forEach((item) => {
      const option = item.service.options.find((opt) => opt.id === item.selectedOption)
      const isHourly = option?.isHourly || false
      const itemTotal = item.price * item.quantity
      subtotal += itemTotal

      tableRows.push([
        item.service.name,
        `${option?.name}${isHourly ? " (Tarifa por hora)" : ""}`,
        `$${item.price.toFixed(2)}${isHourly ? "/hora" : ""}`,
        `${item.quantity}${isHourly ? " horas" : ""}`,
        `$${itemTotal.toFixed(2)}`,
      ])
    })

    // @ts-ignore - jspdf-autotable types
    doc.autoTable({
      head: [tableColumn],
      body: tableRows,
      startY: 95,
      theme: "grid",
      styles: { fontSize: 9 },
      headStyles: { fillColor: [0, 114, 255] },
    })

    // Calcular posición Y después de la tabla
    // @ts-ignore - jspdf-autotable types
    const finalY = (doc as any).lastAutoTable.finalY + 10

    // Calcular descuento
    const discountAmount = discountType === "percentage" ? (subtotal * discount) / 100 : discount

    // Calcular total
    const total = subtotal - discountAmount

    // Resumen
    doc.setFontSize(10)
    doc.text(`Subtotal: $${subtotal.toFixed(2)}`, 150, finalY)

    if (discount > 0) {
      doc.text(
        `Descuento ${discountType === "percentage" ? `(${discount}%)` : ""}: -$${discountAmount.toFixed(2)}`,
        150,
        finalY + 5,
      )
    }

    doc.setFontSize(12)
    doc.setFont(undefined, "bold")
    doc.text(`Total: $${total.toFixed(2)}`, 150, finalY + (discount > 0 ? 12 : 7))
    doc.setFont(undefined, "normal")

    // Información del contrato
    doc.setFontSize(12)
    doc.text("Detalles del Contrato", 20, finalY + 25)

    doc.setFontSize(10)
    doc.text(
      `Tipo de Contrato: ${contractType === "1year" ? "1 año" : contractType === "2year" ? "2 años" : "3 años"}`,
      20,
      finalY + 35,
    )

    // Notas adicionales
    if (client.notes) {
      doc.setFontSize(12)
      doc.text("Notas Adicionales", 20, finalY + 45)

      doc.setFontSize(10)
      doc.text(client.notes, 20, finalY + 55, { maxWidth: 170 })
    }

    // Pie de página
    const pageHeight = doc.internal.pageSize.height
    doc.setFontSize(8)
    doc.setTextColor(100, 100, 100)
    doc.text("Esta cotización es válida por 30 días. Para más información, contáctanos.", 105, pageHeight - 20, {
      align: "center",
    })

    // Guardar el PDF
    doc.save(`Cotizacion_${client.name.replace(/\s+/g, "_")}_${today.toLocaleDateString().replace(/\//g, "-")}.pdf`)
  }

  return (
    <div ref={pdfRef}>
      <Button onClick={generatePDF} className="flex items-center gap-2">
        <FileText size={16} />
        <Download size={16} />
        Generar PDF
      </Button>
    </div>
  )
}
