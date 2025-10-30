"use client"

import { type Facility, facilityTypeLabels, facilityTypeColors } from "@/lib/facilities-data"
import { Card, CardContent, CardHeader } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { MapPin, Star, Users, Clock, Heart, Pencil, Trash2 } from "lucide-react"

interface FacilityCardProps {
  facility: Facility
  onClick?: () => void
  isFavorite?: boolean
  onToggleFavorite?: () => void
  isAdminMode?: boolean
  onEdit?: () => void
  onDelete?: () => void
}

export function FacilityCard({
  facility,
  onClick,
  isFavorite,
  onToggleFavorite,
  isAdminMode,
  onEdit,
  onDelete,
}: FacilityCardProps) {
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

  return (
    <Card className="cursor-pointer hover:shadow-lg transition-shadow relative">
      <div className="absolute top-2 right-2 z-10 flex gap-1">
        {isAdminMode && onDelete && (
          <Button
            variant="outline"
            size="icon"
            className="hover:bg-destructive hover:text-destructive-foreground bg-transparent"
            onClick={(e) => {
              e.stopPropagation()
              if (confirm("この施設を削除してもよろしいですか？")) {
                onDelete()
              }
            }}
          >
            <Trash2 className="w-4 h-4" />
          </Button>
        )}
        {isAdminMode && onEdit && (
          <Button
            variant="outline"
            size="icon"
            className="hover:bg-background/80 bg-transparent"
            onClick={(e) => {
              e.stopPropagation()
              onEdit()
            }}
          >
            <Pencil className="w-4 h-4" />
          </Button>
        )}
        {onToggleFavorite && (
          <Button
            variant="ghost"
            size="icon"
            className="hover:bg-background/80"
            onClick={(e) => {
              e.stopPropagation()
              onToggleFavorite()
            }}
          >
            <Heart className={`w-5 h-5 ${isFavorite ? "fill-red-500 text-red-500" : "text-muted-foreground"}`} />
          </Button>
        )}
      </div>

      <div onClick={onClick}>
        <CardHeader className="pb-3">
          <div className="flex items-start justify-between gap-2">
            <div className="flex-1">
              <h3 className="font-bold text-lg mb-1 text-balance">{facility.name}</h3>
              <Badge
                style={{
                  backgroundColor: facilityTypeColors[facility.type],
                  color: "white",
                }}
                className="text-xs"
              >
                {facilityTypeLabels[facility.type]}
              </Badge>
            </div>
            <div className="flex items-center gap-1 text-sm font-semibold">
              <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
              <span>{facility.rating}</span>
              <span className="text-muted-foreground text-xs">({facility.reviewCount})</span>
            </div>
          </div>
        </CardHeader>
        <CardContent className="space-y-2">
          <div className="flex items-start gap-2 text-sm text-muted-foreground">
            <MapPin className="w-4 h-4 mt-0.5 flex-shrink-0" />
            <span className="text-pretty">{facility.address}</span>
          </div>
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <Clock className="w-4 h-4 flex-shrink-0" />
            <span>{facility.hours}</span>
          </div>
          <div className="flex items-center gap-2">
            <Users className="w-4 h-4 text-muted-foreground" />
            <Badge className={congestionColors[facility.congestion]}>{congestionLabels[facility.congestion]}</Badge>
          </div>
          <p className="text-sm text-muted-foreground line-clamp-2 text-pretty">{facility.description}</p>
        </CardContent>
      </div>
    </Card>
  )
}
