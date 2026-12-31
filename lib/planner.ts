import { TOURS, type Tour } from "@/lib/tours"

/**
 * Planning assumptions used only for clearly labelled estimates in the trip planner.
 * None of these values are Kohistan Traders quotations. Vehicle rental is always
 * quoted separately by the Kohistan Traders team.
 */
export const PLANNER_ASSUMPTIONS = {
  fuelPricePerLitrePKR: 280,
  litresPer100Km: 11,
  travellersPerRoom: 2,
} as const

export type TripInput = {
  tourSlug: string
  nights: number
  travellers: number
  budget?: number | null
}

export type TripEstimate = {
  tour: Tour
  nights: number
  travellers: number
  rooms: number
  accommodation: { low: number; high: number }
  food: number
  fuel: number
  activities: number
  totalLow: number
  totalHigh: number
  vehicleRental: "on-request"
  withinBudget: boolean | null
  alternatives: { tourName: string; nights: number; totalLow: number }[]
}

export function estimateTrip(input: TripInput): TripEstimate {
  const tour = TOURS.find((item) => item.slug === input.tourSlug) ?? TOURS[0]
  const nights = clamp(Math.round(input.nights), 1, 21)
  const travellers = clamp(Math.round(input.travellers), 1, 30)
  const rooms = Math.max(1, Math.ceil(travellers / PLANNER_ASSUMPTIONS.travellersPerRoom))
  const days = nights + 1

  const accommodationLow = rooms * nights * tour.planner.stayPerRoomNight
  const accommodationHigh = Math.round(accommodationLow * 1.6)
  const food = travellers * days * tour.planner.foodPerPersonDay
  const fuel = Math.round(
    (tour.planner.roadKmRoundTrip * PLANNER_ASSUMPTIONS.litresPer100Km * PLANNER_ASSUMPTIONS.fuelPricePerLitrePKR) / 100,
  )
  const activities = travellers * tour.planner.activitiesPerPerson

  const totalLow = accommodationLow + food + fuel + activities
  const totalHigh = accommodationHigh + food + fuel + activities
  const budget = input.budget && input.budget > 0 ? input.budget : null
  const withinBudget = budget === null ? null : budget >= totalLow

  const alternatives: TripEstimate["alternatives"] = []
  if (withinBudget === false && budget !== null) {
    const shorter = Math.max(1, nights - 1)
    for (const candidate of TOURS) {
      for (const candidateNights of [shorter, nights]) {
        const low = estimateBaseLow(candidate, candidateNights, travellers)
        if (low <= budget && candidate.slug !== tour.slug) {
          alternatives.push({
            tourName: candidate.name,
            nights: candidateNights,
            totalLow: low,
          })
          break
        }
      }
      if (alternatives.length >= 2) break
    }
    if (alternatives.length < 2 && shorter !== nights) {
      const low = estimateBaseLow(tour, shorter, travellers)
      if (low <= budget) {
        alternatives.push({ tourName: tour.name, nights: shorter, totalLow: low })
      }
    }
  }

  return {
    tour,
    nights,
    travellers,
    rooms,
    accommodation: { low: accommodationLow, high: accommodationHigh },
    food,
    fuel,
    activities,
    totalLow,
    totalHigh,
    vehicleRental: "on-request",
    withinBudget,
    alternatives,
  }
}

function estimateBaseLow(tour: Tour, nights: number, travellers: number) {
  const rooms = Math.max(1, Math.ceil(travellers / PLANNER_ASSUMPTIONS.travellersPerRoom))
  const days = nights + 1
  const accommodation = rooms * nights * tour.planner.stayPerRoomNight
  const food = travellers * days * tour.planner.foodPerPersonDay
  const fuel = Math.round(
    (tour.planner.roadKmRoundTrip * PLANNER_ASSUMPTIONS.litresPer100Km * PLANNER_ASSUMPTIONS.fuelPricePerLitrePKR) / 100,
  )
  const activities = travellers * tour.planner.activitiesPerPerson
  return accommodation + food + fuel + activities
}

function clamp(value: number, min: number, max: number) {
  return Math.min(Math.max(Number.isFinite(value) ? value : min, min), max)
}
