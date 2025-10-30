"use client"

import { type Facility, facilityTypeLabels, facilityTypeColors } from "@/lib/facilities-data"
import { reviews as allReviews } from "@/lib/facilities-data"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Separator } from "@/components/ui/separator"
import { MapPin, Star, Users, Clock, Phone, Globe, X, TrendingUp, Heart, Pencil, Trash2 } from "lucide-react"
import { MapView } from "@/components/map-view"
import { ReviewList } from "@/components/review-list"
import { ReviewForm } from "@/components/review-form"
import { useState } from "react"

interface FacilityDetailProps {
  facility: Facility
  onClose: () => void
  isFavorite?: boolean
  onToggleFavorite?: () => void
  isAdminMode?: boolean
  onEdit?: () => void
  onDelete?: () => void
}

export function FacilityDetail({
  facility,
  onClose,
  isFavorite,
  onToggleFavorite,
  isAdminMode,
  onEdit,
  onDelete,
}: FacilityDetailProps) {
  const [showReviewForm, setShowReviewForm] = useState(false)
  const facilityReviews = allReviews.filter((review) => review.facilityId === facility.id)

  const congestionLabels = {
    low: "空いている",
    medium: "普通",
    high: "混雑",
  }

  const congestionColors = {
    low: "bg-secondary text-secondary-foreground",
    medium: "bg-yellow-500 text-white",
    high: "bg-destructive text-destructive-foreground",
  }

  const congestionPercentage = {
    low: 30,
    medium: 60,
    high: 90,
  }

  return (
    <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[100] overflow-y-auto" onClick={onClose}>
      <div className="min-h-full flex items-start justify-center p-4">
        <div className="w-full max-w-4xl my-8" onClick={(e) => e.stopPropagation()}>
          <Card className="shadow-2xl">
            <CardHeader className="relative">
              <div className="absolute right-4 top-4 flex items-center gap-2">
                {isAdminMode && onDelete && (
                  <Button
                    variant="outline"
                    size="icon"
                    className="hover:bg-destructive hover:text-destructive-foreground bg-transparent"
                    onClick={() => {
                      if (confirm("この施設を削除してもよろしいですか？")) {
                        onDelete()
                        onClose()
                      }
                    }}
                  >
                    <Trash2 className="w-5 h-5" />
                  </Button>
                )}
                {isAdminMode && onEdit && (
                  <Button variant="outline" size="icon" onClick={onEdit}>
                    <Pencil className="w-5 h-5" />
                  </Button>
                )}
                {onToggleFavorite && (
                  <Button variant="outline" size="icon" onClick={onToggleFavorite}>
                    <Heart className={`w-5 h-5 ${isFavorite ? "fill-red-500 text-red-500" : ""}`} />
                  </Button>
                )}
                <Button variant="ghost" size="icon" onClick={onClose}>
                  <X className="w-5 h-5" />
                </Button>
              </div>

              <div className="pr-24">
                <div className="flex items-start gap-3 mb-3">
                  <Badge
                    style={{
                      backgroundColor: facilityTypeColors[facility.type],
                      color: "white",
                    }}
                    className="text-sm"
                  >
                    {facilityTypeLabels[facility.type]}
                  </Badge>
                  <Badge className={congestionColors[facility.congestion]}>
                    <Users className="w-3 h-3 mr-1" />
                    {congestionLabels[facility.congestion]}
                  </Badge>
                </div>

                <CardTitle className="text-3xl mb-2 text-balance">{facility.name}</CardTitle>

                <div className="flex items-center gap-2 text-lg">
                  <div className="flex items-center gap-1">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <Star
                        key={star}
                        className={`w-5 h-5 ${
                          star <= Math.round(facility.rating) ? "fill-yellow-400 text-yellow-400" : "text-gray-300"
                        }`}
                      />
                    ))}
                  </div>
                  <span className="font-bold">{facility.rating}</span>
                  <span className="text-muted-foreground text-base">({facility.reviewCount}件のレビュー)</span>
                </div>
              </div>
            </CardHeader>

            <CardContent className="space-y-6">
              {/* Basic Information */}
              <div className="space-y-3">
                <div className="flex items-start gap-3">
                  <MapPin className="w-5 h-5 text-muted-foreground mt-0.5 flex-shrink-0" />
                  <div>
                    <p className="font-medium">住所</p>
                    <p className="text-muted-foreground text-pretty">{facility.address}</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Clock className="w-5 h-5 text-muted-foreground mt-0.5 flex-shrink-0" />
                  <div>
                    <p className="font-medium">営業時間</p>
                    <p className="text-muted-foreground">{facility.hours}</p>
                  </div>
                </div>

                {facility.phone && (
                  <div className="flex items-start gap-3">
                    <Phone className="w-5 h-5 text-muted-foreground mt-0.5 flex-shrink-0" />
                    <div>
                      <p className="font-medium">電話番号</p>
                      <p className="text-muted-foreground">{facility.phone}</p>
                    </div>
                  </div>
                )}

                {facility.website && (
                  <div className="flex items-start gap-3">
                    <Globe className="w-5 h-5 text-muted-foreground mt-0.5 flex-shrink-0" />
                    <div>
                      <p className="font-medium">ウェブサイト</p>
                      <a
                        href={facility.website}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-primary hover:underline"
                      >
                        {facility.website}
                      </a>
                    </div>
                  </div>
                )}
              </div>

              <Separator />

              {/* Description */}
              <div>
                <h3 className="font-bold text-lg mb-2">施設について</h3>
                <p className="text-muted-foreground text-pretty leading-relaxed">{facility.description}</p>
              </div>

              {/* Amenities */}
              {facility.amenities.length > 0 && (
                <>
                  <Separator />
                  <div>
                    <h3 className="font-bold text-lg mb-3">設備・サービス</h3>
                    <div className="flex flex-wrap gap-2">
                      {facility.amenities.map((amenity) => (
                        <Badge key={amenity} variant="secondary" className="text-sm">
                          {amenity}
                        </Badge>
                      ))}
                    </div>
                  </div>
                </>
              )}

              {/* Congestion Visualization */}
              <Separator />
              <div>
                <h3 className="font-bold text-lg mb-3 flex items-center gap-2">
                  <TrendingUp className="w-5 h-5" />
                  現在の混雑状況
                </h3>
                <div className="space-y-2">
                  <div className="flex items-center justify-between text-sm">
                    <span className="font-medium">{congestionLabels[facility.congestion]}</span>
                    <span className="text-muted-foreground">{congestionPercentage[facility.congestion]}%</span>
                  </div>
                  <div className="w-full bg-muted rounded-full h-3 overflow-hidden">
                    <div
                      className={`h-full transition-all ${
                        facility.congestion === "low"
                          ? "bg-secondary"
                          : facility.congestion === "medium"
                            ? "bg-yellow-500"
                            : "bg-destructive"
                      }`}
                      style={{ width: `${congestionPercentage[facility.congestion]}%` }}
                    />
                  </div>
                  <p className="text-xs text-muted-foreground">※ 混雑状況は利用者の投稿に基づいています</p>
                </div>
              </div>

              {/* Map */}
              <Separator />
              <div>
                <h3 className="font-bold text-lg mb-3">地図</h3>
                <div className="h-[300px] rounded-lg overflow-hidden border">
                  <MapView facilities={[facility]} center={[facility.lat, facility.lon]} zoom={15} />
                </div>
              </div>

              {/* Reviews Section */}
              <Separator />
              <div>
                <div className="flex items-center justify-between mb-4">
                  <h3 className="font-bold text-lg">レビュー ({facilityReviews.length}件)</h3>
                  <Button onClick={() => setShowReviewForm(!showReviewForm)} variant="default">
                    {showReviewForm ? "キャンセル" : "レビューを書く"}
                  </Button>
                </div>

                {showReviewForm && (
                  <div className="mb-6">
                    <ReviewForm
                      facilityId={facility.id}
                      onSubmit={() => {
                        setShowReviewForm(false)
                        alert("レビューを投稿しました！")
                      }}
                    />
                  </div>
                )}

                <ReviewList reviews={facilityReviews} />
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
