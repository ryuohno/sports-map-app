"use client"

import type React from "react"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { X } from "lucide-react"
import { type Facility, type FacilityType, facilityTypeLabels } from "@/lib/facilities-data"

interface AdminFacilityFormProps {
  onAddFacility?: (facility: Omit<Facility, "id" | "rating" | "reviewCount">) => void
  onUpdateFacility?: (facilityId: string, updates: Partial<Facility>) => void
  editingFacility?: Facility | null
  initialCoords?: [number, number] | null
  onCancel?: () => void
}

export function AdminFacilityForm({
  onAddFacility,
  onUpdateFacility,
  editingFacility,
  initialCoords,
  onCancel,
}: AdminFacilityFormProps) {
  const [open, setOpen] = useState(!!initialCoords || !!editingFacility)
  const [amenities, setAmenities] = useState<string[]>([])
  const [newAmenity, setNewAmenity] = useState("")

  const [formData, setFormData] = useState({
    name: editingFacility?.name || "",
    type: (editingFacility?.type || "gymnasium") as FacilityType,
    lat: editingFacility?.lat || initialCoords?.[0] || 35.17,
    lon: editingFacility?.lon || initialCoords?.[1] || 136.91,
    address: editingFacility?.address || "",
    description: editingFacility?.description || "",
    congestion: (editingFacility?.congestion || "low") as "low" | "medium" | "high",
    hours: editingFacility?.hours || "",
    phone: editingFacility?.phone || "",
    website: editingFacility?.website || "",
  })

  useEffect(() => {
    if (editingFacility) {
      setFormData({
        name: editingFacility.name,
        type: editingFacility.type,
        lat: editingFacility.lat,
        lon: editingFacility.lon,
        address: editingFacility.address,
        description: editingFacility.description,
        congestion: editingFacility.congestion,
        hours: editingFacility.hours,
        phone: editingFacility.phone || "",
        website: editingFacility.website || "",
      })
      setAmenities(editingFacility.amenities || [])
      setOpen(true)
    }
  }, [editingFacility])

  useEffect(() => {
    if (initialCoords) {
      console.log("[v0] AdminFacilityForm: initialCoords changed", initialCoords)
      setFormData((prev) => ({
        ...prev,
        lat: initialCoords[0],
        lon: initialCoords[1],
      }))
      if (!open) {
        setOpen(true)
      }
    }
  }, [initialCoords?.[0], initialCoords?.[1]]) // Watch individual array elements for changes

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()

    console.log("[v0] Form submitted with data:", formData)

    if (editingFacility && onUpdateFacility) {
      onUpdateFacility(editingFacility.id, {
        ...formData,
        amenities,
      })
    } else if (onAddFacility) {
      const newFacility: Omit<Facility, "id" | "rating" | "reviewCount"> = {
        ...formData,
        amenities,
      }
      onAddFacility(newFacility)
    }

    // Reset form
    setFormData({
      name: "",
      type: "gymnasium",
      lat: 35.17,
      lon: 136.91,
      address: "",
      description: "",
      congestion: "low",
      hours: "",
      phone: "",
      website: "",
    })
    setAmenities([])
    setOpen(false)
  }

  const handleOpenChange = (newOpen: boolean) => {
    setOpen(newOpen)
    if (!newOpen && onCancel) {
      onCancel()
    }
  }

  const addAmenity = () => {
    if (newAmenity.trim() && !amenities.includes(newAmenity.trim())) {
      setAmenities([...amenities, newAmenity.trim()])
      setNewAmenity("")
    }
  }

  const removeAmenity = (amenity: string) => {
    setAmenities(amenities.filter((a) => a !== amenity))
  }

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto z-[1000]">
        <DialogHeader>
          <DialogTitle>{editingFacility ? "施設情報を編集" : "新しい施設を追加"}</DialogTitle>
          <DialogDescription>
            {editingFacility
              ? "施設の情報を更新してください。地図をクリックして位置を変更できます。"
              : initialCoords
                ? `選択した位置 (緯度: ${initialCoords[0].toFixed(6)}, 経度: ${initialCoords[1].toFixed(6)}) に施設情報を入力してください`
                : "スポーツ施設の情報を入力してください"}
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div className="col-span-2">
              <Label htmlFor="name">施設名 *</Label>
              <Input
                id="name"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                required
                placeholder="例: 名古屋市中スポーツセンター"
              />
            </div>

            <div>
              <Label htmlFor="type">施設タイプ *</Label>
              <Select
                value={formData.type}
                onValueChange={(value) => {
                  console.log("[v0] Facility type changed to:", value)
                  setFormData({ ...formData, type: value as FacilityType })
                }}
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent className="z-[1100]">
                  {Object.entries(facilityTypeLabels).map(([key, label]) => (
                    <SelectItem key={key} value={key}>
                      {label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div>
              <Label htmlFor="congestion">混雑状況 *</Label>
              <Select
                value={formData.congestion}
                onValueChange={(value) => {
                  console.log("[v0] Congestion changed to:", value)
                  setFormData({ ...formData, congestion: value as "low" | "medium" | "high" })
                }}
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent className="z-[1100]">
                  <SelectItem value="low">空いている</SelectItem>
                  <SelectItem value="medium">普通</SelectItem>
                  <SelectItem value="high">混雑</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="col-span-2">
              <Label htmlFor="address">住所 *</Label>
              <Input
                id="address"
                value={formData.address}
                onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                required
                placeholder="例: 愛知県名古屋市中区栄1-30-40"
              />
            </div>

            <div>
              <Label htmlFor="lat">緯度 *</Label>
              <Input
                id="lat"
                type="number"
                step="0.000001"
                value={formData.lat}
                onChange={(e) => setFormData({ ...formData, lat: Number.parseFloat(e.target.value) })}
                required
                placeholder="35.17"
              />
              {editingFacility && <p className="text-xs text-muted-foreground mt-1">地図をクリックして更新できます</p>}
            </div>

            <div>
              <Label htmlFor="lon">経度 *</Label>
              <Input
                id="lon"
                type="number"
                step="0.000001"
                value={formData.lon}
                onChange={(e) => setFormData({ ...formData, lon: Number.parseFloat(e.target.value) })}
                required
                placeholder="136.91"
              />
              {editingFacility && <p className="text-xs text-muted-foreground mt-1">地図をクリックして更新できます</p>}
            </div>

            <div className="col-span-2">
              <Label htmlFor="description">説明 *</Label>
              <Textarea
                id="description"
                value={formData.description}
                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                required
                placeholder="施設の特徴や利用できるスポーツについて説明してください"
                rows={3}
              />
            </div>

            <div>
              <Label htmlFor="hours">営業時間 *</Label>
              <Input
                id="hours"
                value={formData.hours}
                onChange={(e) => setFormData({ ...formData, hours: e.target.value })}
                required
                placeholder="例: 9:00-21:00"
              />
            </div>

            <div>
              <Label htmlFor="phone">電話番号</Label>
              <Input
                id="phone"
                value={formData.phone}
                onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                placeholder="例: 052-231-9511"
              />
            </div>

            <div className="col-span-2">
              <Label htmlFor="website">ウェブサイト</Label>
              <Input
                id="website"
                type="url"
                value={formData.website}
                onChange={(e) => setFormData({ ...formData, website: e.target.value })}
                placeholder="例: https://example.com"
              />
            </div>

            <div className="col-span-2">
              <Label htmlFor="amenity">設備・アメニティ</Label>
              <div className="flex gap-2">
                <Input
                  id="amenity"
                  value={newAmenity}
                  onChange={(e) => setNewAmenity(e.target.value)}
                  placeholder="例: 駐車場"
                  onKeyDown={(e) => {
                    if (e.key === "Enter") {
                      e.preventDefault()
                      addAmenity()
                    }
                  }}
                />
                <Button type="button" onClick={addAmenity} variant="outline">
                  追加
                </Button>
              </div>
              {amenities.length > 0 && (
                <div className="flex flex-wrap gap-2 mt-2">
                  {amenities.map((amenity) => (
                    <div
                      key={amenity}
                      className="flex items-center gap-1 bg-secondary text-secondary-foreground px-3 py-1 rounded-full text-sm"
                    >
                      {amenity}
                      <button type="button" onClick={() => removeAmenity(amenity)} className="hover:text-destructive">
                        <X className="w-3 h-3" />
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>

          <div className="flex justify-end gap-2 pt-4">
            <Button type="button" variant="outline" onClick={() => handleOpenChange(false)}>
              キャンセル
            </Button>
            <Button type="submit">{editingFacility ? "更新" : "施設を追加"}</Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  )
}
