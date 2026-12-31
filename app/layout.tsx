import type { Metadata, Viewport } from "next"
import { cookies } from "next/headers"
import { Inter, Noto_Nastaliq_Urdu, Sora } from "next/font/google"
import "./globals.css"
import AppShell from "@/components/app-shell"
import { LOCALE_COOKIE, type Locale } from "@/lib/i18n/config"

const inter = Inter({ subsets: ["latin"], variable: "--font-sans", display: "swap" })
const sora = Sora({ subsets: ["latin"], variable: "--font-display", display: "swap" })
const urdu = Noto_Nastaliq_Urdu({
  subsets: ["arabic"],
  weight: ["400", "700"],
  variable: "--font-urdu",
  display: "swap",
})

export const metadata: Metadata = {
  metadataBase: new URL("https://kohistantraders.com"),
  title: {
    default: "Kohistan Traders | Rent a Car & Travel Across Pakistan",
    template: "%s | Kohistan Traders",
  },
  description:
    "Trusted car rental in Pakistan. Explore economy to luxury vehicles with or without drivers for daily, weekly, monthly, wedding and tour rentals. Plan trips with Samahir, our AI travel consultant.",
  keywords: [
    "car rental Pakistan",
    "rent a car Karachi",
    "rent a car Lahore",
    "rent a car Islamabad",
    "Kohistan Traders",
    "northern areas tours",
    "Samahir travel consultant",
  ],
  openGraph: {
    title: "Kohistan Traders | Rent a Car & Travel Across Pakistan",
    description:
      "Explore rental cars across Karachi, Lahore and Islamabad, with or without a driver, and plan your northern Pakistan trip with Samahir.",
    type: "website",
    locale: "en_PK",
    url: "https://kohistantraders.com",
    siteName: "Kohistan Traders",
    images: [{ url: "/images/hero/premium-drive.png", alt: "Kohistan Traders premium car rental" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Kohistan Traders | Rent a Car & Travel Across Pakistan",
    description: "Car rental and northern tour packages across Pakistan, with Samahir as your travel consultant.",
  },
}

export const viewport: Viewport = {
  themeColor: "#0A0E12",
  colorScheme: "dark",
}

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const cookieStore = await cookies()
  const locale: Locale = cookieStore.get(LOCALE_COOKIE)?.value === "ur" ? "ur" : "en"

  return (
    <html
      lang={locale}
      dir={locale === "ur" ? "rtl" : "ltr"}
      className={`${inter.variable} ${sora.variable} ${urdu.variable} bg-background`}
    >
      <body className="font-sans antialiased">
        <AppShell initialLocale={locale}>{children}</AppShell>
      </body>
    </html>
  )
}
