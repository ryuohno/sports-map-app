<script lang="ts">
  import '../app.css'
  
  let { children } = $props()
</script>

<svelte:head>
  <title>みんなのASOVIVA! - 地域スポーツマップ</title>
  <meta name="description" content="名古屋・東海地方のスポーツ施設を探そう" />
  <!-- Added Leaflet CSS link to ensure map tiles load properly -->
  <link rel="stylesheet" href="https://unpkg.com/leaflet@1.9.4/dist/leaflet.css"
    integrity="sha256-p4NxAoJBhIIN+hmNHrzRCf9tD/miZyoHS5obTRR9BMY="
    crossorigin=""/>
</svelte:head>

{@render children()}
