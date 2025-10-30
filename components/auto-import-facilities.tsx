"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog"
import { Progress } from "@/components/ui/progress"
import { Loader2, Download, CheckCircle2, XCircle } from "lucide-react"
import type { Facility } from "@/lib/facilities-data"

interface AutoImportFacilitiesProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  onImportFacilities: (facilities: Omit<Facility, "id">[]) => void
}

const FACILITY_SEARCH_QUERIES = [
  { query: "スポーツセンター 名古屋", type: "gymnasium" },
  { query: "体育館 名古屋", type: "gymnasium" },
  { query: "フィットネスジム 名古屋", type: "gymnasium" },
  { query: "公園 名古屋", type: "park" },
  { query: "プール 名古屋", type: "pool" },
  { query: "スキー場 岐阜", type: "ski" },
]

export function AutoImportFacilities({ open, onOpenChange, onImportFacilities }: AutoImportFacilitiesProps) {
  const [importing, setImporting] = useState(false)
  const [progress, setProgress] = useState(0)
  const [currentQuery, setCurrentQuery] = useState("")
  const [importedCount, setImportedCount] = useState(0)
  const [errors, setErrors] = useState<string[]>([])
  const [completed, setCompleted] = useState(false)

  const mapPlaceTypeToFacilityType = (types: string[]): "gymnasium" | "park" | "pool" | "ski" | "event" => {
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

  const handleAutoImport = async () => {
    setImporting(true)
    setProgress(0)
    setImportedCount(0)
    setErrors([])
    setCompleted(false)

    const allFacilities: Omit<Facility, "id">[] = []
    const seenPlaceIds = new Set<string>()

    for (let i = 0; i < FACILITY_SEARCH_QUERIES.length; i++) {
      const { query } = FACILITY_SEARCH_QUERIES[i]
      setCurrentQuery(query)
      setProgress(((i + 1) / FACILITY_SEARCH_QUERIES.length) * 100)

      try {
        console.log("[v0] Auto-importing facilities for query:", query)

        const response = await fetch(
          `/api/google-places-search?query=${encodeURIComponent(query)}&location=35.1815,136.9066&radius=50000`,
        )

        if (!response.ok) {
          const errorData = await response.json()
          setErrors((prev) => [...prev, `${query}: ${errorData.error || "検索失敗"}`])
          continue
        }

        const data = await response.json()

        if (data.results && data.results.length > 0) {
          const newFacilities = data.results
            .filter((place: any) => !seenPlaceIds.has(place.place_id))
            .slice(0, 5) // Limit to 5 per query to avoid too many results
            .map((place: any) => {
              seenPlaceIds.add(place.place_id)

              const facilityType = mapPlaceTypeToFacilityType(place.types)
              const congestion = estimateCongestion(place.rating, place.user_ratings_total)

              return {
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
            })

          allFacilities.push(...newFacilities)
          setImportedCount(allFacilities.length)
        }

        await new Promise((resolve) => setTimeout(resolve, 1000))
      } catch (error) {
        console.error("[v0] Auto-import error:", error)
        setErrors((prev) => [...prev, `${query}: ${error instanceof Error ? error.message : "エラー"}`])
      }
    }

    console.log("[v0] Auto-import completed. Total facilities:", allFacilities.length)

    if (allFacilities.length > 0) {
      onImportFacilities(allFacilities)
    }

    setCompleted(true)
    setImporting(false)
    setProgress(100)
  }

  const handleClose = () => {
    if (!importing) {
      onOpenChange(false)
      // Reset state after closing
      setTimeout(() => {
        setProgress(0)
        setCurrentQuery("")
        setImportedCount(0)
        setErrors([])
        setCompleted(false)
      }, 300)
    }
  }

  return (
    <Dialog open={open} onOpenChange={handleClose}>
      <DialogContent className="max-w-2xl z-[1000]">
        <DialogHeader>
          <DialogTitle className="text-2xl font-bold text-primary">施設の自動登録</DialogTitle>
          <DialogDescription>
            名古屋・東海地方のスポーツ施設をGoogle Mapsから自動的に検索して登録します。
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-6 py-4">
          {!importing && !completed && (
            <div className="space-y-4">
              <div className="p-4 bg-muted rounded-lg">
                <h4 className="font-semibold mb-2">検索対象:</h4>
                <ul className="text-sm space-y-1 text-muted-foreground">
                  {FACILITY_SEARCH_QUERIES.map((item, index) => (
                    <li key={index}>• {item.query}</li>
                  ))}
                </ul>
              </div>

              <div className="flex gap-2">
                <Button onClick={handleAutoImport} className="flex-1 gap-2">
                  <Download className="h-4 w-4" />
                  自動登録を開始
                </Button>
                <Button onClick={handleClose} variant="outline">
                  キャンセル
                </Button>
              </div>
            </div>
          )}

          {importing && (
            <div className="space-y-4">
              <div className="space-y-2">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-muted-foreground">進行状況</span>
                  <span className="font-medium">{Math.round(progress)}%</span>
                </div>
                <Progress value={progress} className="h-2" />
              </div>

              <div className="p-4 bg-muted rounded-lg">
                <div className="flex items-center gap-2 mb-2">
                  <Loader2 className="h-4 w-4 animate-spin text-primary" />
                  <span className="font-medium">検索中...</span>
                </div>
                <p className="text-sm text-muted-foreground">{currentQuery}</p>
                <p className="text-sm text-muted-foreground mt-2">登録済み: {importedCount}件</p>
              </div>

              {errors.length > 0 && (
                <div className="p-4 bg-red-50 border border-red-200 rounded-lg">
                  <div className="flex items-center gap-2 mb-2">
                    <XCircle className="h-4 w-4 text-red-600" />
                    <span className="font-medium text-red-800">エラー</span>
                  </div>
                  <ul className="text-sm text-red-700 space-y-1">
                    {errors.map((error, index) => (
                      <li key={index}>• {error}</li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          )}

          {completed && (
            <div className="space-y-4">
              <div className="p-6 bg-green-50 border border-green-200 rounded-lg text-center">
                <CheckCircle2 className="h-12 w-12 text-green-600 mx-auto mb-3" />
                <h3 className="font-bold text-lg text-green-900 mb-2">自動登録が完了しました</h3>
                <p className="text-green-700">
                  {importedCount}件の施設を登録しました
                  {errors.length > 0 && `（${errors.length}件のエラー）`}
                </p>
              </div>

              {errors.length > 0 && (
                <div className="p-4 bg-red-50 border border-red-200 rounded-lg">
                  <div className="flex items-center gap-2 mb-2">
                    <XCircle className="h-4 w-4 text-red-600" />
                    <span className="font-medium text-red-800">エラー詳細</span>
                  </div>
                  <ul className="text-sm text-red-700 space-y-1 max-h-32 overflow-y-auto">
                    {errors.map((error, index) => (
                      <li key={index}>• {error}</li>
                    ))}
                  </ul>
                </div>
              )}

              <Button onClick={handleClose} className="w-full">
                閉じる
              </Button>
            </div>
          )}
        </div>
      </DialogContent>
    </Dialog>
  )
}
