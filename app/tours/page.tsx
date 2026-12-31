import type { Metadata } from "next"
import ToursExplorer from "@/components/tours-explorer"

export const metadata: Metadata = {
  title: "Northern Areas Tour Packages with Car & Driver",
  description:
    "Explore Pakistan's northern areas with guided tour packages: Hunza, Skardu, Naran Kaghan, Swat, Kashmir, Fairy Meadows and more. Vehicles, experienced drivers and flexible itineraries.",
}

export default function ToursPage() {
  return <ToursExplorer />
}
