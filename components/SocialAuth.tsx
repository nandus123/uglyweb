"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"

type SocialPlatform = "instagram" | "facebook" | "twitter"

interface SocialAuthProps {
  platform: SocialPlatform
  onSuccess: (userData: any) => void
  onError: (error: string) => void
}

export default function SocialAuth({ platform, onSuccess, onError }: SocialAuthProps) {
  const router = useRouter()
  const [isAuthenticating, setIsAuthenticating] = useState(false)

  const handleAuth = async () => {
    setIsAuthenticating(true)

    try {
      // Configuración para cada plataforma
      const config = {
        instagram: {
          clientId: process.env.NEXT_PUBLIC_INSTAGRAM_CLIENT_ID,
          redirectUri: `${window.location.origin}/auth/instagram/callback`,
          scope: "user_profile,user_media",
        },
        facebook: {
          clientId: process.env.NEXT_PUBLIC_FACEBOOK_APP_ID,
          redirectUri: `${window.location.origin}/auth/facebook/callback`,
          scope: "public_profile,email",
        },
        twitter: {
          clientId: process.env.NEXT_PUBLIC_TWITTER_CLIENT_ID,
          redirectUri: `${window.location.origin}/auth/twitter/callback`,
          scope: "tweet.read,users.read",
        },
      }

      // Construir URL de autorización
      const authUrl =
        platform === "instagram"
          ? `https://api.instagram.com/oauth/authorize?client_id=${config[platform].clientId}&redirect_uri=${config[platform].redirectUri}&scope=${config[platform].scope}&response_type=code`
          : platform === "facebook"
            ? `https://www.facebook.com/v12.0/dialog/oauth?client_id=${config[platform].clientId}&redirect_uri=${config[platform].redirectUri}&scope=${config[platform].scope}`
            : `https://twitter.com/i/oauth2/authorize?client_id=${config[platform].clientId}&redirect_uri=${config[platform].redirectUri}&scope=${config[platform].scope}&response_type=code&state=state&code_challenge=challenge&code_challenge_method=plain`

      // Abrir ventana de autenticación
      const authWindow = window.open(authUrl, "_blank", "width=600,height=600")

      // Escuchar mensaje de la ventana de autenticación
      window.addEventListener("message", (event) => {
        if (event.origin !== window.location.origin) return

        if (event.data.type === "social-auth-success") {
          setIsAuthenticating(false)
          onSuccess(event.data.userData)
          authWindow?.close()
        } else if (event.data.type === "social-auth-error") {
          setIsAuthenticating(false)
          onError(event.data.error)
          authWindow?.close()
        }
      })
    } catch (error) {
      setIsAuthenticating(false)
      onError("Authentication failed")
    }
  }

  return (
    <button
      onClick={handleAuth}
      disabled={isAuthenticating}
      className="w-full flex items-center justify-center gap-3 py-3 px-4 rounded-lg border border-white/20 text-white hover:bg-white/10 transition-colors disabled:opacity-70"
    >
      {isAuthenticating ? "Authenticating..." : `Continue with ${platform.charAt(0).toUpperCase() + platform.slice(1)}`}
    </button>
  )
}
