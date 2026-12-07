import Header from "@/components/header"
import Footer from "@/components/footer"
import WhatsAppButton from "@/components/whatsapp-button"
import { HomeContact, HomeFleet, HomeHero, HomeServices, HomeWhy } from "@/components/home-sections"

export default function Home() {
  return <div className="flex min-h-screen flex-col bg-background"><Header /><main><HomeHero /><HomeFleet /><HomeServices /><HomeWhy /><HomeContact /></main><Footer /><WhatsAppButton /></div>
}
