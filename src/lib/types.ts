export type FacilityType = "gymnasium" | "park" | "pool" | "ski" | "event"

export type CongestionLevel = "low" | "medium" | "high"

export interface Facility {
  id: string
  name: string
  type: FacilityType
  lat: number
  lon: number
  address: string
  description: string
  hours: string
  amenities: string[]
  rating: number
  reviewCount: number
  congestion: CongestionLevel
  reviews: Review[]
}

export interface Review {
  id: string
  author: string
  rating: number
  comment: string
  date: string
  congestion: CongestionLevel
}
