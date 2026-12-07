import type { Metadata, Viewport } from "next"
import type React from "react"
import { Inter } from "next/font/google"
import "@/app/globals.css"

const inter = Inter({ subsets: ["latin"], variable: "--font-sans" })

export const metadata: Metadata = {
  title: "Rent a Car in Karachi, Lahore, Islamabad | Kohistan Traders Pakistan",
  description: "Trusted car rental in Pakistan. Explore economy to luxury vehicles with or without drivers for daily, weekly, monthly, wedding and tour rentals.",
  openGraph: {
    title: "Kohistan Traders | Rent a Car in Pakistan",
    description: "Explore rental cars across Karachi, Lahore and Islamabad, with or without a driver.",
    type: "website",
    url: "https://kohistantraders.com",
    images: [{ url: "/images/hero/premium-drive.png", alt: "Kohistan Traders premium car rental" }],
  },
  metadataBase: new URL("https://kohistantraders.com"),
}
export const viewport: Viewport = { themeColor: "#080B12" }

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return <html lang="en" className={`${inter.variable} bg-background`}><body className="font-sans antialiased">{children}</body></html>
}
