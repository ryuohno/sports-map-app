"use client"

import { useEffect, useState } from "react"
import { type Facility, facilityTypeColors, facilityTypeLabels } from "@/lib/facilities-data"
import { MapPin } from "lucide-react"

interface MapViewProps {
  facilities: Facility[]
  selectedFacility?: Facility | null
  onFacilityClick?: (facility: Facility) => void
  center?: [number, number]
  zoom?: number
  isAdminMode?: boolean
  onMapClick?: (lat: number, lon: number) => void
  newPinLocation?: [number, number] | null
  userLocation?: [number, number] | null // Added userLocation prop
}

export function MapView({
  facilities,
  selectedFacility,
  onFacilityClick,
  center = [35.17, 136.91],
  zoom = 12,
  isAdminMode = false,
  onMapClick,
  newPinLocation,
  userLocation, // Added userLocation prop
}: MapViewProps) {
  const [LeafletMap, setLeafletMap] = useState<any>(null)

  useEffect(() => {
    import("react-leaflet").then((module) => {
      setLeafletMap(module)
    })
  }, [])

  if (!LeafletMap) {
    return (
      <div className="w-full h-full rounded-lg bg-muted flex items-center justify-center">
        <div className="text-muted-foreground">地図を読み込み中...</div>
      </div>
    )
  }

  const { MapContainer, TileLayer, Marker, Popup, useMapEvents } = LeafletMap

  function MapClickHandler() {
    useMapEvents({
      click: (e: any) => {
        if (isAdminMode && onMapClick) {
          onMapClick(e.latlng.lat, e.latlng.lng)
        }
      },
    })
    return null
  }

  function MapController() {
    const map = useMapEvents({})

    useEffect(() => {
      if (center) {
        console.log("[v0] MapController: center changed to", center, "zoom:", zoom)
        map.setView(center, zoom)
      }
    }, [center, zoom, map])

    useEffect(() => {
      if (selectedFacility) {
        console.log("[v0] MapController: selected facility changed", selectedFacility.name)
        map.setView([selectedFacility.lat, selectedFacility.lon], 15)
      }
    }, [selectedFacility, map])

    return null
  }

  const createCustomIcon = (color: string, isSelected: boolean) => {
    if (typeof window === "undefined") return null

    const L = (window as any).L
    if (!L) return null

    return L.divIcon({
      className: "custom-marker",
      html: `
        <div style="position: relative;">
          <svg width="32" height="32" viewBox="0 0 24 24" fill="${color}" stroke="white" strokeWidth="2" style="filter: drop-shadow(0 2px 4px rgba(0,0,0,0.3)); ${isSelected ? "filter: drop-shadow(0 4px 12px rgba(0,0,0,0.5));" : ""}">
            <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path>
            <circle cx="12" cy="10" r="3"></circle>
          </svg>
        </div>
      `,
      iconSize: [32, 32],
      iconAnchor: [16, 32],
      popupAnchor: [0, -32],
    })
  }

  const createNewPinIcon = () => {
    if (typeof window === "undefined") return null

    const L = (window as any).L
    if (!L) return null

    return L.divIcon({
      className: "custom-marker",
      html: `
        <div style="position: relative;">
          <svg width="40" height="40" viewBox="0 0 24 24" fill="#10b981" stroke="white" strokeWidth="2" style="filter: drop-shadow(0 4px 12px rgba(16, 185, 129, 0.6)); animation: bounce 1s infinite;">
            <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path>
            <circle cx="12" cy="10" r="3"></circle>
          </svg>
          <div style="position: absolute; top: -48px; left: 50%; transform: translateX(-50%); background: #10b981; color: white; padding: 4px 12px; border-radius: 8px; white-space: nowrap; font-size: 12px; font-weight: 500;">
            位置を設定
          </div>
        </div>
        <style>
          @keyframes bounce {
            0%, 100% { transform: translateY(0); }
            50% { transform: translateY(-10px); }
          }
        </style>
      `,
      iconSize: [40, 40],
      iconAnchor: [20, 40],
      popupAnchor: [0, -40],
    })
  }

  const createUserLocationIcon = () => {
    if (typeof window === "undefined") return null

    const L = (window as any).L
    if (!L) return null

    return L.divIcon({
      className: "user-location-marker",
      html: `
        <div class="pin-drop-animation">
          <svg width="48" height="48" viewBox="0 0 24 24" fill="#3b82f6" stroke="white" strokeWidth="2" style="filter: drop-shadow(0 4px 12px rgba(59, 130, 246, 0.6));">
            <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path>
            <circle cx="12" cy="10" r="3"></circle>
          </svg>
          <div class="pulse-ring"></div>
          <div style="position: absolute; top: -52px; left: 50%; transform: translateX(-50%); background: #3b82f6; color: white; padding: 6px 14px; border-radius: 8px; white-space: nowrap; font-size: 13px; font-weight: 600; box-shadow: 0 4px 12px rgba(59, 130, 246, 0.4);">
            📍 現在地
          </div>
        </div>
        <style>
          @keyframes dropIn {
            0% {
              transform: translateY(-300px) scale(0.5);
              opacity: 0;
            }
            50% {
              transform: translateY(10px) scale(1.1);
              opacity: 1;
            }
            70% {
              transform: translateY(-5px) scale(0.95);
            }
            100% {
              transform: translateY(0) scale(1);
              opacity: 1;
            }
          }
          
          @keyframes pulse {
            0%, 100% {
              transform: scale(1);
              opacity: 0.6;
            }
            50% {
              transform: scale(1.5);
              opacity: 0;
            }
          }
          
          .pin-drop-animation {
            animation: dropIn 0.8s cubic-bezier(0.34, 1.56, 0.64, 1) forwards;
            position: relative;
          }
          
          .pulse-ring {
            position: absolute;
            top: 50%;
            left: 50%;
            transform: translate(-50%, -50%);
            width: 48px;
            height: 48px;
            border: 3px solid #3b82f6;
            border-radius: 50%;
            animation: pulse 2s ease-out infinite;
          }
        </style>
      `,
      iconSize: [48, 48],
      iconAnchor: [24, 48],
      popupAnchor: [0, -48],
    })
  }

  return (
    <div className="relative w-full h-full rounded-lg overflow-hidden">
      <link
        rel="stylesheet"
        href="https://unpkg.com/leaflet@1.9.4/dist/leaflet.css"
        integrity="sha256-p4NxAoJBhIIN+hmNHrzRCf9tD/miZyoHS5obTRR9BMY="
        crossOrigin=""
      />
      <script
        src="https://unpkg.com/leaflet@1.9.4/dist/leaflet.js"
        integrity="sha256-20nQCchB9co0qIjJZRGuk2/Z9VM+kNiyxNV1lvTlZBo="
        crossOrigin=""
      />

      <MapContainer center={center} zoom={zoom} className="w-full h-full" style={{ background: "#f0f0f0" }}>
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />

        <MapClickHandler />
        <MapController />

        {facilities.map((facility) => {
          const color = facilityTypeColors[facility.type]
          const isSelected = selectedFacility?.id === facility.id
          const icon = createCustomIcon(color, isSelected)

          return icon ? (
            <Marker
              key={facility.id}
              position={[facility.lat, facility.lon]}
              icon={icon}
              eventHandlers={{
                click: () => onFacilityClick?.(facility),
              }}
            >
              <Popup>
                <div className="text-sm">
                  <div className="font-bold">{facility.name}</div>
                  <div className="text-muted-foreground">{facility.type}</div>
                </div>
              </Popup>
            </Marker>
          ) : null
        })}

        {newPinLocation && createNewPinIcon() && (
          <Marker position={[newPinLocation[0], newPinLocation[1]]} icon={createNewPinIcon()} />
        )}

        {userLocation && createUserLocationIcon() && (
          <Marker position={[userLocation[0], userLocation[1]]} icon={createUserLocationIcon()} zIndexOffset={1000}>
            <Popup>
              <div className="text-sm">
                <div className="font-bold">現在地</div>
                <div className="text-muted-foreground text-xs">
                  {userLocation[0].toFixed(6)}, {userLocation[1].toFixed(6)}
                </div>
              </div>
            </Popup>
          </Marker>
        )}
      </MapContainer>

      {isAdminMode && (
        <div className="absolute top-4 left-1/2 transform -translate-x-1/2 bg-primary text-primary-foreground px-4 py-2 rounded-lg shadow-lg text-sm font-medium pointer-events-none z-[1000] animate-pulse">
          地図をクリックして位置を設定
        </div>
      )}

      <div className="absolute bottom-4 right-4 bg-white/95 backdrop-blur-sm rounded-lg shadow-lg p-3 text-xs z-[1000]">
        <div className="font-bold mb-2 text-foreground">施設タイプ</div>
        <div className="space-y-1">
          {Object.entries(facilityTypeColors).map(([type, color]) => (
            <div key={type} className="flex items-center gap-2">
              <MapPin className="w-4 h-4" style={{ color: color, fill: color }} />
              <span className="text-muted-foreground">
                {facilityTypeLabels[type as keyof typeof facilityTypeLabels]}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
