"use client"

import type { Review } from "@/lib/facilities-data"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Star, Users } from "lucide-react"

interface ReviewListProps {
  reviews: Review[]
}

export function ReviewList({ reviews }: ReviewListProps) {
  const congestionLabels = {
    low: "空いていた",
    medium: "普通",
    high: "混雑していた",
  }

  const congestionColors = {
    low: "bg-secondary text-secondary-foreground",
    medium: "bg-yellow-500 text-white",
    high: "bg-destructive text-destructive-foreground",
  }

  if (reviews.length === 0) {
    return (
      <div className="text-center py-8 text-muted-foreground">
        <p>まだレビューがありません</p>
        <p className="text-sm mt-1">最初のレビューを投稿してみませんか？</p>
      </div>
    )
  }

  return (
    <div className="space-y-4">
      {reviews.map((review) => (
        <Card key={review.id}>
          <CardContent className="pt-6">
            <div className="flex items-start justify-between mb-3">
              <div>
                <p className="font-bold">{review.userName}</p>
                <p className="text-xs text-muted-foreground">
                  {new Date(review.date).toLocaleDateString("ja-JP", {
                    year: "numeric",
                    month: "long",
                    day: "numeric",
                  })}
                </p>
              </div>
              <div className="flex items-center gap-1">
                {[1, 2, 3, 4, 5].map((star) => (
                  <Star
                    key={star}
                    className={`w-4 h-4 ${star <= review.rating ? "fill-yellow-400 text-yellow-400" : "text-gray-300"}`}
                  />
                ))}
              </div>
            </div>

            <Badge className={`${congestionColors[review.congestion]} mb-3`}>
              <Users className="w-3 h-3 mr-1" />
              {congestionLabels[review.congestion]}
            </Badge>

            <p className="text-muted-foreground text-pretty leading-relaxed">{review.comment}</p>
          </CardContent>
        </Card>
      ))}
    </div>
  )
}
