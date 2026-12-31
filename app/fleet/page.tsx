import type { Metadata } from "next"
import FleetExplorer from "@/components/fleet-explorer"

export const metadata: Metadata = {
  title: "Our Fleet | Rent a Car in Karachi, Lahore & Islamabad",
  description:
    "Explore the Kohistan Traders fleet: economy to luxury cars, 4x4 SUVs, vans and wedding cars. Seating, transmission, fuel and driver details, with rental quotes on request.",
}

export default function FleetPage() {
  return <FleetExplorer />
}
