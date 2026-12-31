import type { Metadata } from "next"
import ServicesPage from "@/components/services-page"

export const metadata: Metadata = {
  title: "Car Rental Services: Daily, Weekly, Monthly & Corporate",
  description:
    "Kohistan Traders car rental services: daily, weekly, monthly and yearly plans, with or without a driver, luxury wedding cars and corporate transport across Karachi, Lahore and Islamabad.",
}

export default function Services() {
  return <ServicesPage />
}
