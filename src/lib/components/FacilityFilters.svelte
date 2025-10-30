<script lang="ts">
  import { facilityTypeLabels, facilityTypeColors, congestionLabels } from '$lib/data/facilities'
  import type { FacilityType, CongestionLevel } from '$lib/types'
  
  let { 
    selectedTypes = [],
    selectedCongestion = [],
    onTypeToggle = (type: string) => {},
    onCongestionToggle = (level: string) => {}
  }: {
    selectedTypes: string[]
    selectedCongestion: string[]
    onTypeToggle?: (type: string) => void
    onCongestionToggle?: (level: string) => void
  } = $props()
  
  let showFilters = $state(false)
  
  const types = Object.keys(facilityTypeLabels) as FacilityType[]
  const congestionLevels = Object.keys(congestionLabels) as CongestionLevel[]
  
  const activeFilterCount = $derived(selectedTypes.length + selectedCongestion.length)
</script>

<div class="relative">
  <button 
    onclick={() => showFilters = !showFilters}
    class="flex items-center gap-2 px-4 py-2 border border-border rounded-lg hover:bg-muted transition-colors"
  >
    <span>フィルター</span>
    {#if activeFilterCount > 0}
      <span class="bg-primary text-primary-foreground rounded-full w-6 h-6 flex items-center justify-center text-xs font-bold">
        {activeFilterCount}
      </span>
    {/if}
  </button>
  
  {#if showFilters}
    <div class="absolute top-full mt-2 right-0 bg-white border border-border rounded-lg shadow-lg p-4 w-80 z-50">
      <div class="mb-4">
        <h3 class="font-semibold mb-2">施設タイプ</h3>
        <div class="space-y-2">
          {#each types as type}
            <label class="flex items-center gap-2 cursor-pointer hover:bg-muted p-2 rounded">
              <input 
                type="checkbox" 
                checked={selectedTypes.includes(type)}
                onchange={() => onTypeToggle(type)}
                class="w-4 h-4"
              />
              <div 
                class="w-3 h-3 rounded-full" 
                style="background-color: {facilityTypeColors[type]}"
              ></div>
              <span class="text-sm">{facilityTypeLabels[type]}</span>
            </label>
          {/each}
        </div>
      </div>
      
      <div>
        <h3 class="font-semibold mb-2">混雑状況</h3>
        <div class="space-y-2">
          {#each congestionLevels as level}
            <label class="flex items-center gap-2 cursor-pointer hover:bg-muted p-2 rounded">
              <input 
                type="checkbox" 
                checked={selectedCongestion.includes(level)}
                onchange={() => onCongestionToggle(level)}
                class="w-4 h-4"
              />
              <span class="text-sm">{congestionLabels[level]}</span>
            </label>
          {/each}
        </div>
      </div>
      
      <button 
        onclick={() => showFilters = false}
        class="w-full mt-4 px-4 py-2 bg-primary text-primary-foreground rounded-lg hover:opacity-90"
      >
        閉じる
      </button>
    </div>
  {/if}
</div>
