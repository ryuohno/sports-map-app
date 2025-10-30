<script lang="ts">
  import { facilityTypeColors, facilityTypeLabels } from '$lib/data/facilities'
  import type { FacilityType } from '$lib/types'
  
  const types = Object.keys(facilityTypeColors) as FacilityType[]
</script>

<div class="bg-white border border-border rounded-lg p-4 shadow-lg">
  <h3 class="font-semibold mb-3 text-sm">施設タイプ</h3>
  <div class="space-y-2">
    {#each types as type}
      <div class="flex items-center gap-2 text-sm">
        <div 
          class="w-3 h-3 rounded-full" 
          style="background-color: {facilityTypeColors[type]}"
        ></div>
        <span>{facilityTypeLabels[type]}</span>
      </div>
    {/each}
  </div>
</div>
