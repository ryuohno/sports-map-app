import { writable } from "svelte/store"

const { subscribe, set, update } = writable({
  isAdminMode: false,
  selectedFacility: null as any,
  userLocation: null as [number, number] | null,
  searchQuery: "",
  selectedTypes: [] as string[],
  selectedCongestion: [] as string[],
  showFavorites: false,
})

export function toggleAdminMode() {
  update((state) => ({
    ...state,
    isAdminMode: !state.isAdminMode,
  }))
}

export function setSelectedFacility(facility: any) {
  update((state) => ({
    ...state,
    selectedFacility: facility,
  }))
}

export function setUserLocation(location: [number, number] | null) {
  update((state) => ({
    ...state,
    userLocation: location,
  }))
}

export function setSearchQuery(query: string) {
  update((state) => ({
    ...state,
    searchQuery: query,
  }))
}

export function toggleFacilityType(type: string) {
  update((state) => {
    const index = state.selectedTypes.indexOf(type)
    const newSelectedTypes = index > -1 ? state.selectedTypes.filter((t) => t !== type) : [...state.selectedTypes, type]

    console.log("[v0] Toggling facility type:", type, "New selection:", newSelectedTypes)

    return {
      ...state,
      selectedTypes: newSelectedTypes,
    }
  })
}

export function toggleCongestion(level: string) {
  update((state) => {
    const index = state.selectedCongestion.indexOf(level)
    const newSelectedCongestion =
      index > -1 ? state.selectedCongestion.filter((l) => l !== level) : [...state.selectedCongestion, level]

    console.log("[v0] Toggling congestion:", level, "New selection:", newSelectedCongestion)

    return {
      ...state,
      selectedCongestion: newSelectedCongestion,
    }
  })
}

export function toggleShowFavorites() {
  update((state) => ({
    ...state,
    showFavorites: !state.showFavorites,
  }))
}

export const appState = {
  subscribe,
  toggleAdminMode,
  setSelectedFacility,
  setUserLocation,
  setSearchQuery,
  toggleFacilityType,
  toggleCongestion,
  toggleShowFavorites,
}
