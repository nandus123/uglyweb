import { Inter, Bowlby_One } from "next/font/google"

const bowlbyOne = Bowlby_One({
  weight: "400",
  subsets: ["latin"],
  display: "swap",
  variable: "--font-bowlby-one",
})

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-inter",
})

export { bowlbyOne, inter }
