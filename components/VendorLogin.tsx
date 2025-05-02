"use client"

import type React from "react"

import { useState } from "react"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogClose } from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Button } from "@/components/ui/button"
import { X, CheckCircle, AlertCircle, LogIn } from "lucide-react"
import { bowlbyOne } from "@/app/fonts"
import { z } from "zod"

// Esquema de validación para el formulario
const loginSchema = z.object({
  email: z.string().email({ message: "Please enter a valid email" }),
  password: z.string().min(6, { message: "Password must be at least 6 characters" }),
  rememberMe: z.boolean().optional(),
})

type LoginData = z.infer<typeof loginSchema>

interface VendorLoginProps {
  isOpen: boolean
  onClose: () => void
}

export default function VendorLogin({ isOpen, onClose }: VendorLoginProps) {
  const [loginData, setLoginData] = useState<LoginData>({
    email: "",
    password: "",
    rememberMe: false,
  })

  const [errors, setErrors] = useState<Partial<Record<keyof LoginData, string>>>({})
  const [touched, setTouched] = useState<Partial<Record<keyof LoginData, boolean>>>({})
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitStatus, setSubmitStatus] = useState<"idle" | "success" | "error">("idle")

  const validateField = (field: keyof LoginData, value: any) => {
    try {
      loginSchema.shape[field].parse(value)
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

  const handleTextChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target
    setLoginData((prev) => ({ ...prev, [name]: value }))

    if (touched[name as keyof LoginData]) {
      validateField(name as keyof LoginData, value)
    }
  }

  const handleCheckboxChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, checked } = e.target
    setLoginData((prev) => ({ ...prev, [name]: checked }))
  }

  const handleBlur = (e: React.FocusEvent<HTMLInputElement>) => {
    const { name, value } = e.target
    setTouched((prev) => ({ ...prev, [name]: true }))
    validateField(name as keyof LoginData, value)
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)

    // Validar todos los campos
    let isValid = true
    Object.entries(loginSchema.shape).forEach(([key]) => {
      const fieldKey = key as keyof LoginData
      // Saltamos la validación de campos opcionales
      if (fieldKey === "rememberMe") return

      const fieldValid = validateField(fieldKey, loginData[fieldKey])
      if (!fieldValid) isValid = false
      setTouched((prev) => ({ ...prev, [fieldKey]: true }))
    })

    if (!isValid) {
      setIsSubmitting(false)
      return
    }

    try {
      // Simulamos una petición a un servidor
      await new Promise((resolve) => setTimeout(resolve, 1500))

      // En un caso real, aquí enviaríamos los datos a un endpoint
      console.log("Vendor login attempt:", loginData)

      // Mostrar mensaje de éxito
      setSubmitStatus("success")

      // Resetear el formulario después de 2 segundos
      setTimeout(() => {
        setLoginData({
          email: "",
          password: "",
          rememberMe: false,
        })
        setTouched({})
        setSubmitStatus("idle")
        onClose()
      }, 2000)
    } catch (error) {
      console.error("Error during login:", error)
      setSubmitStatus("error")
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-[450px] max-h-[90vh] overflow-y-auto bg-white border-accent">
        <div className="sticky top-0 flex justify-between items-center bg-white py-2 z-10">
          <DialogHeader>
            <DialogTitle className={`${bowlbyOne.className} text-2xl text-title`}>Vendor Login</DialogTitle>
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
              <h3 className="font-medium text-dark">Login successful!</h3>
              <p className="text-sm text-dark/70">Redirecting to your vendor dashboard...</p>
            </div>
          </div>
        )}

        {submitStatus === "error" && (
          <div className="bg-red-50 rounded-lg p-4 flex items-center gap-3 animate-in fade-in slide-in-from-bottom-5 duration-300">
            <div className="bg-red-500 rounded-full p-2">
              <AlertCircle size={20} className="text-white" />
            </div>
            <div>
              <h3 className="font-medium text-dark">Login failed</h3>
              <p className="text-sm text-dark/70">Invalid email or password. Please try again.</p>
            </div>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-6 pt-2">
          <div className="space-y-4">
            {/* Email */}
            <div className="space-y-2">
              <Label htmlFor="email" className="text-dark">
                Email
              </Label>
              <Input
                id="email"
                name="email"
                type="email"
                value={loginData.email}
                onChange={handleTextChange}
                onBlur={handleBlur}
                className={`w-full bg-white border ${
                  errors.email && touched.email ? "border-red-500" : "border-gray-300"
                } rounded-md px-4 py-2 text-dark placeholder:text-gray-400`}
                placeholder="your.email@example.com"
              />
              {errors.email && touched.email && <p className="text-xs text-red-500 mt-1">{errors.email}</p>}
            </div>

            {/* Password */}
            <div className="space-y-2">
              <div className="flex justify-between items-center">
                <Label htmlFor="password" className="text-dark">
                  Password
                </Label>
                <a href="#" className="text-xs text-cta hover:underline">
                  Forgot password?
                </a>
              </div>
              <Input
                id="password"
                name="password"
                type="password"
                value={loginData.password}
                onChange={handleTextChange}
                onBlur={handleBlur}
                className={`w-full bg-white border ${
                  errors.password && touched.password ? "border-red-500" : "border-gray-300"
                } rounded-md px-4 py-2 text-dark placeholder:text-gray-400`}
                placeholder="••••••••"
              />
              {errors.password && touched.password && <p className="text-xs text-red-500 mt-1">{errors.password}</p>}
            </div>

            {/* Remember Me */}
            <div className="flex items-center gap-2">
              <input
                type="checkbox"
                id="rememberMe"
                name="rememberMe"
                checked={loginData.rememberMe}
                onChange={handleCheckboxChange}
                className="rounded border-gray-300 text-cta focus:ring-cta"
              />
              <Label htmlFor="rememberMe" className="text-sm text-dark">
                Remember me
              </Label>
            </div>
          </div>

          <Button
            type="submit"
            className="bg-cta text-white hover:bg-[#0058cc] w-full py-6 text-lg"
            disabled={isSubmitting || submitStatus === "success"}
          >
            {isSubmitting ? (
              <span className="flex items-center gap-2">
                <div className="animate-spin rounded-full h-4 w-4 border-2 border-white border-t-transparent"></div>
                Logging in...
              </span>
            ) : (
              <span className="flex items-center justify-center gap-2">
                <LogIn size={18} />
                Log In
              </span>
            )}
          </Button>

          <div className="text-center text-sm text-gray-500">
            <p>
              Don't have an account?{" "}
              <a href="#" className="text-cta hover:underline">
                Apply as a vendor
              </a>
            </p>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  )
}
