import type { Metadata } from "next"
import ContactPage from "@/components/contact-page"

export const metadata: Metadata = {
  title: "Contact Us | Book a Car or Tour with Kohistan Traders",
  description:
    "Contact Kohistan Traders for car rental bookings across Karachi, Lahore and Islamabad, or to plan a northern Pakistan tour. Call 0300-3712954, WhatsApp or send a booking enquiry.",
}

export default function Contact() {
  return <ContactPage />
}
