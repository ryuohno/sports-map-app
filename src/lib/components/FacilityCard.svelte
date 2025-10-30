<script lang="ts">
  import { facilityTypeLabels, facilityTypeColors, congestionLabels } from '$lib/data/facilities'
  import { favoritesStore } from '$lib/stores/favorites.svelte'
  import type { Facility } from '$lib/types'
  
  let { 
    facility,
    isAdminMode = false,
    onEdit = () => {},
    onDelete = () => {},
    onClick = () => {}
  }: {
    facility: Facility
    isAdminMode?: boolean
    onEdit?: () => void
    onDelete?: () => void
    onClick?: () => void
  } = $props()
  
  let isFavorite = $state(false)
  
  $effect(() => {
    favoritesStore.favorites.subscribe((favorites: string[]) => {
      isFavorite = favorites.includes(facility.id)
    })
  })
  
  function toggleFavorite(e: Event) {
    e.stopPropagation()
    favoritesStore.toggle(facility.id)
  }
</script>

<div 
  class="bg-card border border-border rounded-lg p-4 hover:shadow-lg transition-shadow cursor-pointer"
  onclick={onClick}
  role="button"
  tabindex="0"
  onkeydown={(e) => { if (e.key === 'Enter' || e.key === ' ') onClick(e) }}
>
  <div class="flex items-start justify-between mb-2">
    <div class="flex-1">
      <div class="flex items-center gap-2 mb-1">
        <h3 class="font-bold text-lg">{facility.name}</h3>
        <button 
          onclick={toggleFavorite}
          class="text-xl hover:scale-110 transition-transform"
        >
          {isFavorite ? '❤️' : '🤍'}
        </button>
      </div>
      <div class="flex items-center gap-2 mb-2">
        <span 
          class="inline-block px-2 py-1 rounded text-xs text-white"
          style="background-color: {facilityTypeColors[facility.type]}"
        >
          {facilityTypeLabels[facility.type]}
        </span>
        <span class="text-xs px-2 py-1 rounded bg-muted">
          {congestionLabels[facility.congestion]}
        </span>
      </div>
    </div>
    {#if isAdminMode}
      <div class="flex gap-1">
        <button 
          onclick={(e) => { e.stopPropagation(); onEdit() }}
          class="p-2 hover:bg-muted rounded"
          title="編集"
        >
          ✏️
        </button>
        <button 
          onclick={(e) => { e.stopPropagation(); onDelete() }}
          class="p-2 hover:bg-muted rounded"
          title="削除"
        >
          🗑️
        </button>
      </div>
    {/if}
  </div>
  
  <div class="text-sm text-muted-foreground mb-2">
    📍 {facility.address}
  </div>
  
  <div class="text-sm text-muted-foreground mb-2">
    🕐 {facility.hours}
  </div>
  
  <div class="flex items-center gap-2 text-sm">
    <span class="text-yellow-500">★</span>
    <span class="font-semibold">{facility.rating}</span>
    <span class="text-muted-foreground">({facility.reviewCount}件のレビュー)</span>
  </div>
  
  <p class="text-sm text-muted-foreground mt-2 line-clamp-2">
    {facility.description}
  </p>
</div>
