"use client"

import { type FacilityType, facilityTypeLabels, facilityTypeColors } from "@/lib/facilities-data"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Search, Filter } from "lucide-react"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuCheckboxItem,
  DropdownMenuTrigger,
  DropdownMenuLabel,
  DropdownMenuSeparator,
} from "@/components/ui/dropdown-menu"

interface FacilityFiltersProps {
  searchQuery: string
  onSearchChange: (query: string) => void
  selectedTypes: FacilityType[]
  onTypesChange: (types: FacilityType[]) => void
  selectedCongestion: ("low" | "medium" | "high")[]
  onCongestionChange: (congestion: ("low" | "medium" | "high")[]) => void
}

export function FacilityFilters({
  searchQuery,
  onSearchChange,
  selectedTypes,
  onTypesChange,
  selectedCongestion,
  onCongestionChange,
}: FacilityFiltersProps) {
  const facilityTypes = Object.keys(facilityTypeLabels) as FacilityType[]
  const congestionOptions = [
    { value: "low" as const, label: "空いている" },
    { value: "medium" as const, label: "普通" },
    { value: "high" as const, label: "混雑" },
  ]

  const toggleType = (type: FacilityType) => {
    if (selectedTypes.includes(type)) {
      onTypesChange(selectedTypes.filter((t) => t !== type))
    } else {
      onTypesChange([...selectedTypes, type])
    }
  }

  const toggleCongestion = (congestion: "low" | "medium" | "high") => {
    if (selectedCongestion.includes(congestion)) {
      onCongestionChange(selectedCongestion.filter((c) => c !== congestion))
    } else {
      onCongestionChange([...selectedCongestion, congestion])
    }
  }

  return (
    <div className="flex flex-col sm:flex-row gap-3">
      <div className="relative flex-1">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
        <Input
          placeholder="施設名や住所で検索..."
          value={searchQuery}
          onChange={(e) => onSearchChange(e.target.value)}
          className="pl-9"
        />
      </div>

      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button variant="outline" className="gap-2 bg-transparent">
            <Filter className="w-4 h-4" />
            フィルター
            {(selectedTypes.length > 0 || selectedCongestion.length > 0) && (
              <span className="ml-1 px-2 py-0.5 bg-primary text-primary-foreground rounded-full text-xs">
                {selectedTypes.length + selectedCongestion.length}
              </span>
            )}
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end" className="w-56">
          <DropdownMenuLabel>施設タイプ</DropdownMenuLabel>
          <DropdownMenuSeparator />
          {facilityTypes.map((type) => (
            <DropdownMenuCheckboxItem
              key={type}
              checked={selectedTypes.includes(type)}
              onCheckedChange={() => toggleType(type)}
            >
              <div className="flex items-center gap-2">
                <div
                  className="w-3 h-3 rounded-full flex-shrink-0"
                  style={{ backgroundColor: facilityTypeColors[type] }}
                />
                <span>{facilityTypeLabels[type]}</span>
              </div>
            </DropdownMenuCheckboxItem>
          ))}
          <DropdownMenuSeparator />
          <DropdownMenuLabel>混雑状況</DropdownMenuLabel>
          <DropdownMenuSeparator />
          {congestionOptions.map((option) => (
            <DropdownMenuCheckboxItem
              key={option.value}
              checked={selectedCongestion.includes(option.value)}
              onCheckedChange={() => toggleCongestion(option.value)}
            >
              {option.label}
            </DropdownMenuCheckboxItem>
          ))}
        </DropdownMenuContent>
      </DropdownMenu>
    </div>
  )
}
