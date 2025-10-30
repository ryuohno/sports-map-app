import { defaultFacilities } from "$lib/data/facilities"
import type { Facility } from "$lib/types"
import { writable } from "svelte/store"

class FacilitiesStore {
  private _facilities: any

  constructor() {
    this._facilities = writable([])
    if (typeof window !== "undefined") {
      this.loadFacilities()
    }
  }

  get facilities() {
    return this._facilities
  }

  loadFacilities() {
    const stored = localStorage.getItem("custom_facilities")
    const hidden = localStorage.getItem("hidden_facilities")
    const customFacilities = stored ? JSON.parse(stored) : []
    const hiddenIds = hidden ? JSON.parse(hidden) : []

    this._facilities.set([...defaultFacilities.filter((f) => !hiddenIds.includes(f.id)), ...customFacilities])
  }

  addFacility(facility: Facility) {
    const stored = localStorage.getItem("custom_facilities")
    const customFacilities = stored ? JSON.parse(stored) : []
    customFacilities.push(facility)
    localStorage.setItem("custom_facilities", JSON.stringify(customFacilities))
    this.loadFacilities()
  }

  updateFacility(facility: Facility) {
    const stored = localStorage.getItem("custom_facilities")
    const customFacilities = stored ? JSON.parse(stored) : []
    const index = customFacilities.findIndex((f: Facility) => f.id === facility.id)

    if (index !== -1) {
      customFacilities[index] = facility
      localStorage.setItem("custom_facilities", JSON.stringify(customFacilities))
      this.loadFacilities()
    }
  }

  deleteFacility(id: string) {
    const isDefault = defaultFacilities.some((f) => f.id === id)

    if (isDefault) {
      const hidden = localStorage.getItem("hidden_facilities")
      const hiddenIds = hidden ? JSON.parse(hidden) : []
      hiddenIds.push(id)
      localStorage.setItem("hidden_facilities", JSON.stringify(hiddenIds))
    } else {
      const stored = localStorage.getItem("custom_facilities")
      const customFacilities = stored ? JSON.parse(stored) : []
      const filtered = customFacilities.filter((f: Facility) => f.id !== id)
      localStorage.setItem("custom_facilities", JSON.stringify(filtered))
    }

    this.loadFacilities()
  }
}

export const facilitiesStore = new FacilitiesStore()
