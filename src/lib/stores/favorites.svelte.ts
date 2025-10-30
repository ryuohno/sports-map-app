import { writable } from "svelte/store"

class FavoritesStore {
  private _favorites: any

  constructor() {
    this._favorites = writable([])
    if (typeof window !== "undefined") {
      this.loadFavorites()
    }
  }

  get favorites() {
    return this._favorites
  }

  loadFavorites() {
    const stored = localStorage.getItem("favorites")
    this._favorites.set(stored ? JSON.parse(stored) : [])
  }

  toggle(facilityId: string) {
    this._favorites.update((favorites: string[]) => {
      if (favorites.includes(facilityId)) {
        return favorites.filter((id) => id !== facilityId)
      } else {
        return [...favorites, facilityId]
      }
    })
    localStorage.setItem("favorites", JSON.stringify(this._favorites))
  }

  isFavorite(facilityId: string): boolean {
    let favorites: string[] = []
    this._favorites.subscribe((value) => (favorites = value))
    return favorites.includes(facilityId)
  }
}

export const favoritesStore = new FavoritesStore()
