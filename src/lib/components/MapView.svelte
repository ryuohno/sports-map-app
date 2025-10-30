<script lang="ts">
  import { onMount } from 'svelte'
  import { facilityTypeColors, facilityTypeLabels } from '$lib/data/facilities'
  import type { Facility } from '$lib/types'
  
  let { 
    facilities = [],
    selectedFacility = null,
    userLocation = null,
    isAdminMode = false,
    onMapClick = (lat: number, lon: number) => {},
    onFacilityClick = (facility: Facility) => {}
  }: {
    facilities: Facility[]
    selectedFacility?: Facility | null
    userLocation?: [number, number] | null
    isAdminMode?: boolean
    onMapClick?: (lat: number, lon: number) => void
    onFacilityClick?: (facility: Facility) => void
  } = $props()
  
  let mapContainer: HTMLDivElement
  let map: any
  let markers: any[] = []
  let userMarker: any = null
  
  onMount(async () => {
    console.log('[v0] Initializing map...')
    
    // @ts-ignore
    const L = await import('leaflet')
    
    // Initialize map with proper options
    try {
      map = L.map(mapContainer, {
        center: [35.17, 136.91],
        zoom: 12,
        zoomControl: true,
        attributionControl: true
      })
      
      console.log('[v0] Map initialized successfully')
      
      // Add tile layer
      L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        attribution: '© OpenStreetMap contributors',
        maxZoom: 19,
        minZoom: 8
      }).addTo(map)
      
      console.log('[v0] Tile layer added')
      
      // Handle map clicks in admin mode
      map.on('click', (e: any) => {
        if (isAdminMode) {
          console.log('[v0] Map clicked:', e.latlng)
          onMapClick(e.latlng.lat, e.latlng.lng)
        }
      })
      
      // Initial marker update
      updateMarkers()
      
      // Force map to recalculate size after a short delay
      setTimeout(() => {
        map.invalidateSize()
        console.log('[v0] Map size invalidated')
      }, 100)
      
    } catch (error) {
      console.error('[v0] Map initialization error:', error)
    }
    
    return () => {
      if (map) {
        map.remove()
      }
    }
  })
  
  $effect(() => {
    if (map) {
      const facilityCount = facilities.length
      const facilityIds = facilities.map(f => f.id).join(',')
      console.log('[v0] Facilities effect triggered. Count:', facilityCount, 'IDs:', facilityIds)
      updateMarkers()
    }
  })
  
  $effect(() => {
    if (map && userLocation) {
      updateUserMarker()
      map.setView(userLocation, 14)
    }
  })
  
  async function updateMarkers() {
    if (!map) return
    
    console.log('[v0] Updating markers, facility count:', facilities.length)
    console.log('[v0] Facility types:', facilities.map(f => f.type).join(', '))
    
    // @ts-ignore
    const L = await import('leaflet')
    
    // Clear existing markers
    markers.forEach(marker => marker.remove())
    markers = []
    
    // Add facility markers
    facilities.forEach(facility => {
      const color = facilityTypeColors[facility.type]
      
      const icon = L.divIcon({
        html: `
          <div style="position: relative;">
            <svg width="32" height="32" viewBox="0 0 24 24" style="filter: drop-shadow(0 2px 4px rgba(0,0,0,0.3));">
              <path fill="${color}" d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z"/>
            </svg>
          </div>
        `,
        className: 'custom-marker',
        iconSize: [32, 32],
        iconAnchor: [16, 32],
        popupAnchor: [0, -32]
      })
      
      const marker = L.marker([facility.lat, facility.lon], { icon })
        .addTo(map)
        .bindPopup(`
          <div class="p-2">
            <h3 class="font-bold">${facility.name}</h3>
            <p class="text-sm text-gray-600">${facilityTypeLabels[facility.type]}</p>
          </div>
        `)
        .on('click', () => {
          onFacilityClick(facility)
        })
      
      markers.push(marker)
    })
    
    // Fit bounds if there are facilities
    if (facilities.length > 0) {
      const bounds = L.latLngBounds(facilities.map(f => [f.lat, f.lon]))
      map.fitBounds(bounds, { padding: [50, 50] })
    }
    
    console.log('[v0] Markers updated, total:', markers.length)
  }
  
  async function updateUserMarker() {
    if (!map || !userLocation) return
    
    // @ts-ignore
    const L = await import('leaflet')
    
    // Remove existing user marker
    if (userMarker) {
      userMarker.remove()
    }
    
    // Create user location marker with animation
    const icon = L.divIcon({
      html: `
        <div class="drop-in">
          <div class="pulse" style="position: absolute; width: 20px; height: 20px; background: rgba(33, 150, 243, 0.3); border-radius: 50%; top: 6px; left: 6px;"></div>
          <svg width="32" height="32" viewBox="0 0 24 24">
            <circle cx="12" cy="12" r="8" fill="#2196F3" stroke="white" stroke-width="2"/>
            <circle cx="12" cy="12" r="3" fill="white"/>
          </svg>
          <div style="position: absolute; top: 35px; left: 50%; transform: translateX(-50%); white-space: nowrap; background: white; padding: 4px 8px; border-radius: 4px; box-shadow: 0 2px 4px rgba(0,0,0,0.2); font-size: 12px;">
            📍 現在地
          </div>
        </div>
      `,
      className: 'user-marker',
      iconSize: [32, 32],
      iconAnchor: [16, 16]
    })
    
    userMarker = L.marker(userLocation, { icon }).addTo(map)
  }
</script>

<div bind:this={mapContainer} class="w-full h-full rounded-lg" style="min-height: 600px; position: relative; z-index: 0;"></div>

<style>
  :global(.custom-marker) {
    background: none;
    border: none;
  }
  
  :global(.user-marker) {
    background: none;
    border: none;
  }
  
  /* Added critical Leaflet container styles */
  :global(.leaflet-container) {
    font-family: inherit;
  }
</style>
