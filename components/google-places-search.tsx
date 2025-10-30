"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Search, MapPin, Star, Clock, Plus, Loader2, CheckSquare, Square } from "lucide-react"
import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Checkbox } from "@/components/ui/checkbox"
import type { Facility, FacilityType } from "@/lib/facilities-data"

interface GooglePlacesSearchProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  onImportFacility: (facility: Omit<Facility, "id">) => void
}

interface PlaceResult {
  place_id: string
  name: string
  formatted_address: string
  geometry: {
    location: {
      lat: number
      lng: number
    }
  }
  rating?: number
  user_ratings_total?: number
  opening_hours?: {
    weekday_text?: string[]
    open_now?: boolean
  }
  types: string[]
  photos?: Array<{
    photo_reference: string
  }>
}

export function GooglePlacesSearch({ open, onOpenChange, onImportFacility }: GooglePlacesSearchProps) {
  const [searchQuery, setSearchQuery] = useState("")
  const [searchResults, setSearchResults] = useState<PlaceResult[]>([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [selectedPlaces, setSelectedPlaces] = useState<Set<string>>(new Set())

  const mapPlaceTypeToFacilityType = (types: string[]): FacilityType => {
    if (types.includes("gym") || types.includes("health")) return "gymnasium"
    if (types.includes("park")) return "park"
    if (types.includes("swimming_pool")) return "pool"
    if (types.includes("ski_resort")) return "ski"
    if (types.includes("stadium") || types.includes("sports_complex")) return "gymnasium"
    return "event"
  }

  const estimateCongestion = (rating?: number, reviewCount?: number): "low" | "medium" | "high" => {
    if (!rating || !reviewCount) return "medium"
    if (rating >= 4.5 && reviewCount > 500) return "high"
    if (rating >= 4.0 && reviewCount > 200) return "medium"
    return "low"
  }

  const handleSearch = async () => {
    if (!searchQuery.trim()) {
      setError("検索キーワードを入力してください")
      return
    }

    setLoading(true)
    setError(null)

    try {
      console.log("[v0] Searching Google Places for:", searchQuery)

      const response = await fetch(
        `/api/google-places-search?query=${encodeURIComponent(searchQuery)}&location=35.1815,136.9066&radius=50000`,
      )

      if (!response.ok) {
        const errorData = await response.json()
        if (response.status === 500 && errorData.error?.includes("API key")) {
          throw new Error("Google Maps APIキーが設定されていません。管理者に連絡してください。")
        }
        throw new Error(errorData.error || "検索に失敗しました")
      }

      const data = await response.json()
      console.log("[v0] Google Places results:", data)

      if (data.results && data.results.length > 0) {
        setSearchResults(data.results)
      } else {
        setError("検索結果が見つかりませんでした")
        setSearchResults([])
      }
    } catch (err) {
      console.error("[v0] Google Places search error:", err)
      setError(err instanceof Error ? err.message : "検索中にエラーが発生しました")
      setSearchResults([])
    } finally {
      setLoading(false)
    }
  }

  const handleImport = (place: PlaceResult) => {
    console.log("[v0] Importing facility from Google Places:", place)

    const facilityType = mapPlaceTypeToFacilityType(place.types)
    const congestion = estimateCongestion(place.rating, place.user_ratings_total)

    const newFacility: Omit<Facility, "id"> = {
      name: place.name,
      type: facilityType,
      address: place.formatted_address,
      lat: place.geometry.location.lat,
      lon: place.geometry.location.lng,
      description: `${place.name}は${place.formatted_address}にある施設です。`,
      hours: place.opening_hours?.weekday_text?.join("\n") || "営業時間の情報はありません",
      rating: place.rating || 0,
      reviewCount: place.user_ratings_total || 0,
      congestion: congestion,
      amenities: [],
      reviews: [],
    }

    onImportFacility(newFacility)
    setSearchResults([])
    setSearchQuery("")
    onOpenChange(false)
  }

  const toggleSelection = (placeId: string) => {
    const newSelected = new Set(selectedPlaces)
    if (newSelected.has(placeId)) {
      newSelected.delete(placeId)
    } else {
      newSelected.add(placeId)
    }
    setSelectedPlaces(newSelected)
  }

  const toggleSelectAll = () => {
    if (selectedPlaces.size === searchResults.length) {
      setSelectedPlaces(new Set())
    } else {
      setSelectedPlaces(new Set(searchResults.map((p) => p.place_id)))
    }
  }

  const handleImportSelected = () => {
    const selectedResults = searchResults.filter((place) => selectedPlaces.has(place.place_id))

    selectedResults.forEach((place) => {
      const facilityType = mapPlaceTypeToFacilityType(place.types)
      const congestion = estimateCongestion(place.rating, place.user_ratings_total)

      const newFacility: Omit<Facility, "id"> = {
        name: place.name,
        type: facilityType,
        address: place.formatted_address,
        lat: place.geometry.location.lat,
        lon: place.geometry.location.lng,
        description: `${place.name}は${place.formatted_address}にある施設です。`,
        hours: place.opening_hours?.weekday_text?.join("\n") || "営業時間の情報はありません",
        rating: place.rating || 0,
        reviewCount: place.user_ratings_total || 0,
        congestion: congestion,
        amenities: [],
        reviews: [],
      }

      onImportFacility(newFacility)
    })

    setSearchResults([])
    setSearchQuery("")
    setSelectedPlaces(new Set())
    onOpenChange(false)
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto z-[1000]">
        <DialogHeader>
          <DialogTitle className="text-2xl font-bold text-primary">Google Mapsから施設を検索</DialogTitle>
        </DialogHeader>

        <div className="space-y-4">
          <div className="flex gap-2">
            <Input
              placeholder="施設名やキーワードを入力（例: スポーツセンター 名古屋）"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && handleSearch()}
              className="flex-1"
            />
            <Button onClick={handleSearch} disabled={loading}>
              {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : <Search className="h-4 w-4" />}
              <span className="ml-2">検索</span>
            </Button>
          </div>

          {error && (
            <div className="p-4 bg-red-50 border border-red-200 rounded-lg">
              <p className="text-sm text-red-800">{error}</p>
            </div>
          )}

          {searchResults.length > 0 && (
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <h3 className="font-semibold text-lg">検索結果 ({searchResults.length}件)</h3>
                  <Button variant="outline" size="sm" onClick={toggleSelectAll}>
                    {selectedPlaces.size === searchResults.length ? (
                      <>
                        <CheckSquare className="h-4 w-4 mr-1" />
                        すべて解除
                      </>
                    ) : (
                      <>
                        <Square className="h-4 w-4 mr-1" />
                        すべて選択
                      </>
                    )}
                  </Button>
                </div>
                {selectedPlaces.size > 0 && (
                  <Button onClick={handleImportSelected} className="bg-primary">
                    <Plus className="h-4 w-4 mr-1" />
                    選択した{selectedPlaces.size}件をインポート
                  </Button>
                )}
              </div>

              <div className="space-y-3 max-h-[500px] overflow-y-auto">
                {searchResults.map((place) => (
                  <Card key={place.place_id} className="p-4 hover:shadow-md transition-shadow">
                    <div className="flex items-start gap-4">
                      <Checkbox
                        checked={selectedPlaces.has(place.place_id)}
                        onCheckedChange={() => toggleSelection(place.place_id)}
                        className="mt-1"
                      />

                      <div className="flex-1 space-y-2">
                        <h4 className="font-semibold text-lg">{place.name}</h4>

                        <div className="flex items-center gap-2 text-sm text-muted-foreground">
                          <MapPin className="h-4 w-4" />
                          <span>{place.formatted_address}</span>
                        </div>

                        {place.rating && (
                          <div className="flex items-center gap-2">
                            <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                            <span className="font-medium">{place.rating}</span>
                            <span className="text-sm text-muted-foreground">
                              ({place.user_ratings_total}件のレビュー)
                            </span>
                          </div>
                        )}

                        {place.opening_hours?.open_now !== undefined && (
                          <div className="flex items-center gap-2">
                            <Clock className="h-4 w-4" />
                            <Badge variant={place.opening_hours.open_now ? "default" : "secondary"}>
                              {place.opening_hours.open_now ? "営業中" : "営業時間外"}
                            </Badge>
                          </div>
                        )}

                        <div className="flex flex-wrap gap-1">
                          {place.types.slice(0, 3).map((type) => (
                            <Badge key={type} variant="outline" className="text-xs">
                              {type}
                            </Badge>
                          ))}
                        </div>
                      </div>

                      <Button onClick={() => handleImport(place)} size="sm" variant="outline">
                        <Plus className="h-4 w-4 mr-1" />
                        インポート
                      </Button>
                    </div>
                  </Card>
                ))}
              </div>
            </div>
          )}

          {!loading && searchResults.length === 0 && !error && searchQuery && (
            <div className="text-center py-8 text-muted-foreground">
              <Search className="h-12 w-12 mx-auto mb-2 opacity-50" />
              <p>検索結果がありません</p>
            </div>
          )}
        </div>
      </DialogContent>
    </Dialog>
  )
}
