import type React from "react"
import "./globals.css"
import "./prevent-zoom.css"
import type { Metadata } from "next"
import { bowlbyOne, inter } from "./fonts"

export const metadata: Metadata = {
  title: "Ugly Content",
  description: "Creative Studio for Brands That Want to Stand Out",
    generator: 'v0.dev'
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${bowlbyOne.variable} ${inter.variable}`}>
      <body className="min-h-screen bg-white">{children}</body>
    </html>
  )
}
