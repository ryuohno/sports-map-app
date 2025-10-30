"use client"

import { useState, useEffect } from "react"

const FAVORITES_KEY = "asoviva-favorites"

export function useFavorites() {
  const [favorites, setFavorites] = useState<string[]>([])
  const [isLoaded, setIsLoaded] = useState(false)

  useEffect(() => {
    // Load favorites from localStorage
    const stored = localStorage.getItem(FAVORITES_KEY)
    if (stored) {
      try {
        setFavorites(JSON.parse(stored))
      } catch (error) {
        console.error("Failed to load favorites:", error)
      }
    }
    setIsLoaded(true)
  }, [])

  const addFavorite = (facilityId: string) => {
    setFavorites((prev) => {
      const updated = [...prev, facilityId]
      localStorage.setItem(FAVORITES_KEY, JSON.stringify(updated))
      return updated
    })
  }

  const removeFavorite = (facilityId: string) => {
    setFavorites((prev) => {
      const updated = prev.filter((id) => id !== facilityId)
      localStorage.setItem(FAVORITES_KEY, JSON.stringify(updated))
      return updated
    })
  }

  const toggleFavorite = (facilityId: string) => {
    if (favorites.includes(facilityId)) {
      removeFavorite(facilityId)
    } else {
      addFavorite(facilityId)
    }
  }

  const isFavorite = (facilityId: string) => {
    return favorites.includes(facilityId)
  }

  return {
    favorites,
    isLoaded,
    addFavorite,
    removeFavorite,
    toggleFavorite,
    isFavorite,
  }
}
