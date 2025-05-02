"use client"

import type React from "react"

import { useState } from "react"
import * as DialogPrimitive from "@radix-ui/react-dialog"
import { DialogContent, DialogHeader, DialogTitle, DialogClose } from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { X, CheckCircle, AlertCircle } from "lucide-react"
import { bowlbyOne } from "@/app/fonts"
import { z } from "zod"

const formSchema = z.object({
  name: z.string().min(2, { message: "Name must be at least 2 characters" }),
  email: z.string().email({ message: "Please enter a valid email" }),
  phone: z.string().min(5, { message: "Please enter a valid phone number" }),
  company: z.string().optional(),
  website: z.string().optional(),
  vendorType: z.string().min(1, { message: "Please select a vendor type" }),
  experience: z.string().min(1, { message: "Please select your experience level" }),
  portfolio: z.string().min(5, { message: "Please provide a portfolio link" }),
  message: z.string().optional(),
  agreeTerms: z.boolean().refine((val) => val === true, { message: "You must agree to the terms" }),
})

type FormData = z.infer<typeof formSchema>

const vendorTypeOptions = [
  { id: "photographer", label: "Photographer" },
  { id: "videographer", label: "Videographer" },
  { id: "motion-designer", label: "Motion Designer" },
  { id: "graphic-designer", label: "Graphic Designer" },
  { id: "3d-artist", label: "3D Artist" },
  { id: "sound-engineer", label: "Sound Engineer" },
  { id: "copywriter", label: "Copywriter" },
  { id: "art-director", label: "Art Director" },
]

const experienceOptions = [
  { id: "junior", label: "Junior (1-2 years)" },
  { id: "mid", label: "Mid-level (3-5 years)" },
  { id: "senior", label: "Senior (5+ years)" },
  { id: "expert", label: "Expert (10+ years)" },
]

interface VendorFormProps {
  isOpen: boolean
  onClose: () => void
}

export default function VendorForm({ isOpen, onClose }: VendorFormProps) {
  const [formData, setFormData] = useState<FormData>({
    name: "",
    email: "",
    phone: "",
    company: "",
    website: "",
    vendorType: "",
    experience: "",
    portfolio: "",
    message: "",
    agreeTerms: false,
  })

  const [errors, setErrors] = useState<Partial<Record<keyof FormData, string>>>({})
  const [touched, setTouched] = useState<Partial<Record<keyof FormData, boolean>>>({})
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitStatus, setSubmitStatus] = useState<"idle" | "success" | "error">("idle")
  const [fileSelected, setFileSelected] = useState(false)

  const validateField = (field: keyof FormData, value: any) => {
    try {
      formSchema.shape[field].parse(value)
      setErrors((prev) => ({ ...prev, [field]: undefined }))
      return true
    } catch (error) {
      if (error instanceof z.ZodError) {
        setErrors((prev) => ({ ...prev, [field]: error.errors[0].message }))
        return false
      }
      return false
    }
  }

  const handleTextChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
    if (touched[name as keyof FormData]) validateField(name as keyof FormData, value)
  }

  const handleSelectChange = (field: keyof FormData, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }))
    setTouched((prev) => ({ ...prev, [field]: true }))
    validateField(field, value)
  }

  const handleCheckboxChange = (field: keyof FormData, checked: boolean) => {
    setFormData((prev) => ({ ...prev, [field]: checked }))
    setTouched((prev) => ({ ...prev, [field]: true }))
    validateField(field, checked)
  }

  const handleBlur = (e: React.FocusEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    setTouched((prev) => ({ ...prev, [name]: true }))
    validateField(name as keyof FormData, value)
  }

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files
    setFileSelected(files && files.length > 0)
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)

    let isValid = true
    Object.entries(formSchema.shape).forEach(([key]) => {
      const fieldKey = key as keyof FormData
      if (["message", "company", "website"].includes(fieldKey)) return
      const fieldValid = validateField(fieldKey, formData[fieldKey])
      if (!fieldValid) isValid = false
      setTouched((prev) => ({ ...prev, [fieldKey]: true }))
    })

    if (!isValid) {
      setIsSubmitting(false)
      return
    }

    try {
      await new Promise((res) => setTimeout(res, 1500))
      console.log("Vendor application submitted:", formData)
      setSubmitStatus("success")
      setTimeout(() => {
        setFormData({
          name: "",
          email: "",
          phone: "",
          company: "",
          website: "",
          vendorType: "",
          experience: "",
          portfolio: "",
          message: "",
          agreeTerms: false,
        })
        setTouched({})
        setSubmitStatus("idle")
        setFileSelected(false)
        onClose()
      }, 3000)
    } catch (error) {
      console.error("Error submitting vendor application:", error)
      setSubmitStatus("error")
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <DialogPrimitive.Root open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-[600px] max-h-[90vh] overflow-y-auto bg-white border-accent">
        <div className="sticky top-0 flex justify-between items-center bg-white py-2 z-10">
          <DialogHeader>
            <DialogTitle className={`${bowlbyOne.className} text-2xl text-title`}>
              Vendor Application
            </DialogTitle>
          </DialogHeader>
          <DialogClose className="rounded-full h-8 w-8 flex items-center justify-center hover:bg-gray-100">
            <X size={18} className="text-dark" />
            <span className="sr-only">Close</span>
          </DialogClose>
        </div>

        {submitStatus === "success" && (
          <div className="bg-green-50 rounded-lg p-4 flex items-center gap-3 animate-in fade-in slide-in-from-bottom-5 duration-300">
            <div className="bg-green-500 rounded-full p-2">
              <CheckCircle size={20} className="text-white" />
            </div>
            <div>
              <h3 className="font-medium text-dark">Application submitted successfully!</h3>
              <p className="text-sm text-dark/70">We'll review your application and get back to you soon.</p>
            </div>
          </div>
        )}

        {submitStatus === "error" && (
          <div className="bg-red-50 rounded-lg p-4 flex items-center gap-3 animate-in fade-in slide-in-from-bottom-5 duration-300">
            <div className="bg-red-500 rounded-full p-2">
              <AlertCircle size={20} className="text-white" />
            </div>
            <div>
              <h3 className="font-medium text-dark">An error occurred</h3>
              <p className="text-sm text-dark/70">Please try again or contact us directly.</p>
            </div>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Aquí sigue el resto de los inputs... */}
        </form>
      </DialogContent>
    </DialogPrimitive.Root>
  )
}
