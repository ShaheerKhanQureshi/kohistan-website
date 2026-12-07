import Link from "next/link"
import { MessageCircle } from "lucide-react"

export default function WhatsAppButton() {
  return <Link href="https://wa.me/923003712954?text=Hello!%20I%27d%20like%20to%20book%20a%20car%20rental%20with%20Kohistan%20Traders." target="_blank" rel="noopener noreferrer" className="fixed bottom-5 right-5 z-40 flex size-14 items-center justify-center rounded-full bg-primary text-primary-foreground shadow-xl transition-transform hover:scale-105" aria-label="Contact us on WhatsApp"><MessageCircle className="size-6" /></Link>
}
