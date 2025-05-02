import { NextResponse } from "next/server"

// Esta es una API de ejemplo para obtener reels de Instagram
// En producción, necesitarías implementar la autenticación con Instagram
// y usar su API Graph para obtener los reels reales

export async function GET() {
  try {
    // En producción, aquí harías una llamada a la API de Instagram
    // Ejemplo:
    // const response = await fetch(
    //   `https://graph.instagram.com/me/media?fields=id,caption,media_url,permalink,timestamp,username&access_token=${process.env.INSTAGRAM_ACCESS_TOKEN}`
    // );
    // const data = await response.json();

    // Por ahora, devolvemos datos de ejemplo
    const mockReels = [
      {
        id: "1",
        mediaUrl: "/placeholder.svg?height=600&width=400&text=Reel+1",
        permalink: "https://www.instagram.com/p/example1/",
        caption: "Explorando nuevas técnicas de fotografía para nuestros clientes #UglyContent #Fotografía",
        timestamp: "2023-05-15T14:30:00Z",
        likes: 245,
        comments: 32,
        username: "uglycontent",
        userAvatar: "/images/logo_ugly_isotipo.png",
      },
      {
        id: "2",
        mediaUrl: "/placeholder.svg?height=600&width=400&text=Reel+2",
        permalink: "https://www.instagram.com/p/example2/",
        caption: "Detrás de cámaras de nuestra última sesión de fotos corporativas #BehindTheScenes",
        timestamp: "2023-05-10T09:15:00Z",
        likes: 189,
        comments: 17,
        username: "uglycontent",
        userAvatar: "/images/logo_ugly_isotipo.png",
      },
      // Más reels de ejemplo...
    ]

    return NextResponse.json(mockReels)
  } catch (error) {
    console.error("Error fetching Instagram reels:", error)
    return NextResponse.json({ error: "Failed to fetch Instagram reels" }, { status: 500 })
  }
}
