"use client"

import { useEffect, useState } from "react"
import { Tabs } from "@/components/ui/tabs"

const categories = ["economy", "mid-range", "executive", "premium", "luxury", "vans"]

export default function FleetTabs({ children, className }: { children: React.ReactNode; className?: string }) {
  const [category, setCategory] = useState("economy")
  useEffect(() => {
    const syncHash = () => {
      const hash = window.location.hash.slice(1)
      if (categories.includes(hash)) setCategory(hash)
    }
    syncHash()
    window.addEventListener("hashchange", syncHash)
    return () => window.removeEventListener("hashchange", syncHash)
  }, [])
  return <Tabs value={category} onValueChange={(value) => { setCategory(value); window.history.replaceState(null, "", `#${value}`) }} className={className}>{children}</Tabs>
}
