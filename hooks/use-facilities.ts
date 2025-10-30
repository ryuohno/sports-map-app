"use client"

import { useState, useEffect } from "react"
import { facilities as defaultFacilities, type Facility } from "@/lib/facilities-data"

const STORAGE_KEY = "asoviva_custom_facilities"

export function useFacilities() {
  const [customFacilities, setCustomFacilities] = useState<Facility[]>([])
  const [isLoaded, setIsLoaded] = useState(false)

  // Load custom facilities from localStorage
  useEffect(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY)
      if (stored) {
        const parsed = JSON.parse(stored)
        setCustomFacilities(parsed)
      }
    } catch (error) {
      console.error("Failed to load custom facilities:", error)
    } finally {
      setIsLoaded(true)
    }
  }, [])

  // Save custom facilities to localStorage
  const saveCustomFacilities = (facilities: Facility[]) => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(facilities))
      setCustomFacilities(facilities)
    } catch (error) {
      console.error("Failed to save custom facilities:", error)
    }
  }

  // Add a new facility
  const addFacility = (facilityData: Omit<Facility, "id" | "rating" | "reviewCount">) => {
    const newFacility: Facility = {
      ...facilityData,
      id: `custom-${Date.now()}`,
      rating: 0,
      reviewCount: 0,
    }

    const updated = [...customFacilities, newFacility]
    saveCustomFacilities(updated)
  }

  // Update an existing facility
  const updateFacility = (facilityId: string, updates: Partial<Facility>) => {
    // Check if it's a custom facility
    const customIndex = customFacilities.findIndex((f) => f.id === facilityId)
    if (customIndex !== -1) {
      const updated = [...customFacilities]
      updated[customIndex] = { ...updated[customIndex], ...updates }
      saveCustomFacilities(updated)
      return true
    }

    // Check if it's a default facility - create a custom version
    const defaultFacility = defaultFacilities.find((f) => f.id === facilityId)
    if (defaultFacility) {
      const updatedFacility = { ...defaultFacility, ...updates }
      const updated = [...customFacilities, updatedFacility]
      saveCustomFacilities(updated)
      return true
    }

    return false
  }

  // Delete a facility
  const deleteFacility = (facilityId: string) => {
    // Only allow deleting custom facilities or creating a "deleted" marker for default facilities
    const isDefaultFacility = defaultFacilities.some((f) => f.id === facilityId)

    if (isDefaultFacility) {
      // For default facilities, we can't actually delete them, but we can hide them
      // by adding a deleted marker to localStorage
      const deletedKey = `${STORAGE_KEY}_deleted`
      try {
        const stored = localStorage.getItem(deletedKey)
        const deleted = stored ? JSON.parse(stored) : []
        if (!deleted.includes(facilityId)) {
          deleted.push(facilityId)
          localStorage.setItem(deletedKey, JSON.stringify(deleted))
        }
      } catch (error) {
        console.error("Failed to mark facility as deleted:", error)
      }
    } else {
      // For custom facilities, remove from the list
      const updated = customFacilities.filter((f) => f.id !== facilityId)
      saveCustomFacilities(updated)
    }

    // Force a reload by updating state
    setIsLoaded(false)
    setTimeout(() => setIsLoaded(true), 0)
  }

  const getDeletedFacilities = (): string[] => {
    try {
      const deletedKey = `${STORAGE_KEY}_deleted`
      const stored = localStorage.getItem(deletedKey)
      return stored ? JSON.parse(stored) : []
    } catch (error) {
      console.error("Failed to load deleted facilities:", error)
      return []
    }
  }

  const deletedIds = getDeletedFacilities()
  const allFacilities = [
    ...defaultFacilities.filter((df) => !customFacilities.some((cf) => cf.id === df.id) && !deletedIds.includes(df.id)),
    ...customFacilities,
  ]

  return {
    facilities: allFacilities,
    customFacilities,
    addFacility,
    updateFacility,
    deleteFacility,
    isLoaded,
  }
}
