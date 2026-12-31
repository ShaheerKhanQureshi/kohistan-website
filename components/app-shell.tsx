"use client"

import { MotionConfig } from "motion/react"
import { LanguageProvider, type Locale } from "@/lib/i18n"
import Header from "@/components/header"
import Footer from "@/components/footer"
import WhatsAppButton from "@/components/whatsapp-button"
import { EnquiryProvider } from "@/components/enquiry"
import SamahirWidget from "@/components/samahir-widget"
import { CustomCursor, ScrollProgress } from "@/components/scroll-experience"

export default function AppShell({
  initialLocale,
  children,
}: {
  initialLocale: Locale
  children: React.ReactNode
}) {
  return (
    <LanguageProvider initialLocale={initialLocale}>
      <MotionConfig reducedMotion="user">
        <EnquiryProvider>
          <ScrollProgress />
          <CustomCursor />
          <Header />
          <main id="main-content" className="min-h-screen">
            {children}
          </main>
          <Footer />
          <WhatsAppButton />
          <SamahirWidget />
        </EnquiryProvider>
      </MotionConfig>
    </LanguageProvider>
  )
}
