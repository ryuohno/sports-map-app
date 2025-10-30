<script lang="ts">
  import FacilityCard from './FacilityCard.svelte'
  import type { Facility } from '$lib/types'
  
  let { 
    facilities = [],
    isAdminMode = false,
    onFacilityClick = (facility: Facility) => {},
    onEdit = (facility: Facility) => {},
    onDelete = (facility: Facility) => {}
  }: {
    facilities: Facility[]
    isAdminMode?: boolean
    onFacilityClick?: (facility: Facility) => void
    onEdit?: (facility: Facility) => void
    onDelete?: (facility: Facility) => void
  } = $props()
</script>

<div class="space-y-3">
  {#each facilities as facility (facility.id)}
    <FacilityCard 
      {facility}
      {isAdminMode}
      onClick={() => onFacilityClick(facility)}
      onEdit={() => onEdit(facility)}
      onDelete={() => onDelete(facility)}
    />
  {:else}
    <div class="text-center py-8 text-muted-foreground">
      <p>該当する施設が見つかりませんでした</p>
    </div>
  {/each}
</div>
