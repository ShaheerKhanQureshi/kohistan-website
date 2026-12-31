import type { Metadata } from "next"
import AboutPage from "@/components/about-page"

export const metadata: Metadata = {
  title: "About Kohistan Traders: Trusted Car Rental in Pakistan",
  description:
    "Learn about Kohistan Traders: a car rental company with over a decade of service across Karachi, Lahore and Islamabad, a diverse fleet, professional drivers and 24/7 support.",
}

export default function About() {
  return <AboutPage />
}
