"use client"

import { useEffect } from "react"

export default function AuthCallback({ params }) {
  const { platform } = params

  useEffect(() => {
    const queryParams = new URLSearchParams(window.location.search)
    const code = queryParams.get("code")
    const error = queryParams.get("error")

    if (error) {
      window.opener.postMessage(
        {
          type: "social-auth-error",
          error: error,
        },
        window.location.origin,
      )
      window.close()
      return
    }

    if (code) {
      // Aquí harías una petición a tu backend para intercambiar el código por un token
      // y obtener información del usuario

      // Ejemplo simulado:
      setTimeout(() => {
        window.opener.postMessage(
          {
            type: "social-auth-success",
            userData: {
              id: "123456789",
              username: "usuario_ejemplo",
              platform: platform,
            },
          },
          window.location.origin,
        )
        window.close()
      }, 1000)
    }
  }, [platform])

  return (
    <div className="flex min-h-screen items-center justify-center">
      <div className="text-center">
        <div className="w-16 h-16 border-4 border-t-blue-500 border-r-transparent border-b-transparent border-l-transparent rounded-full animate-spin mx-auto mb-4"></div>
        <h1 className="text-xl font-bold">Authenticating with {platform}...</h1>
        <p className="text-gray-500 mt-2">Please wait, you will be redirected automatically.</p>
      </div>
    </div>
  )
}
