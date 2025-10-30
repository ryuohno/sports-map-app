<script lang="ts">
  import { writable, derived } from 'svelte/store'
  import { facilitiesStore } from '$lib/stores/facilities.svelte'
  import { favoritesStore } from '$lib/stores/favorites.svelte'
  import { appState, toggleAdminMode, setSelectedFacility, setUserLocation, setSearchQuery, toggleFacilityType, toggleCongestion, toggleShowFavorites } from '$lib/stores/app.svelte'
  import { onMount } from 'svelte'
  import MapView from '$lib/components/MapView.svelte'
  import MapLegend from '$lib/components/MapLegend.svelte'
  import FacilityList from '$lib/components/FacilityList.svelte'
  import FacilityFilters from '$lib/components/FacilityFilters.svelte'
  import type { Facility } from '$lib/types'
  
  const showWelcome = writable(true)
  
  const facilitiesStoreValue = facilitiesStore.facilities
  const favoritesStoreValue = favoritesStore.favorites
  
  const filteredFacilities = derived([facilitiesStoreValue, favoritesStoreValue, appState], ([$facilitiesStoreValue, $favoritesStoreValue, $appState]) => {
    console.log('[v0] Computing filteredFacilities. Total facilities:', $facilitiesStoreValue.length, 'Selected types:', $appState.selectedTypes)
    
    let result = $facilitiesStoreValue
    
    if ($appState.searchQuery) {
      result = result.filter(f => 
        f.name.toLowerCase().includes($appState.searchQuery.toLowerCase()) ||
        f.address.toLowerCase().includes($appState.searchQuery.toLowerCase())
      )
    }
    
    if ($appState.selectedTypes.length > 0) {
      result = result.filter(f => $appState.selectedTypes.includes(f.type))
      console.log('[v0] After type filter:', result.length, 'facilities')
    }
    
    if ($appState.selectedCongestion.length > 0) {
      result = result.filter(f => $appState.selectedCongestion.includes(f.congestion))
    }
    
    if ($appState.showFavorites) {
      result = result.filter(f => $favoritesStoreValue.includes(f.id))
    }
    
    console.log('[v0] Final filtered facilities count:', result.length)
    return result
  })
  
  onMount(() => {
    const hasVisited = localStorage.getItem('has_visited')
    if (hasVisited) {
      showWelcome.set(false)
    }
  })
  
  function enterApp() {
    localStorage.setItem('has_visited', 'true')
    showWelcome.set(false)
  }
  
  function getCurrentLocation() {
    console.log('[v0] Getting current location...')
    
    const isPreview = window.location.hostname.includes('vusercontent.net') || 
                      window.location.hostname.includes('vercel.app')
    
    if (!('geolocation' in navigator)) {
      alert('お使いのブラウザは位置情報機能に対応していません。')
      return
    }
    
    navigator.geolocation.getCurrentPosition(
      (position) => {
        console.log('[v0] Location obtained:', position.coords.latitude, position.coords.longitude)
        setUserLocation([position.coords.latitude, position.coords.longitude])
        alert('現在地を取得しました')
      },
      (error) => {
        console.error('[v0] Geolocation error:', error)
        
        if (error.code === error.PERMISSION_DENIED && isPreview) {
          const defaultLocation: [number, number] = [35.1815, 136.9066]
          setUserLocation(defaultLocation)
          alert('プレビュー環境では位置情報が制限されています。\n\nテスト用に名古屋市中心部の座標を設定しました。\n\n本番環境では実際の位置情報が使用されます。')
          return
        }
        
        let errorMessage = '位置情報の取得に失敗しました'
        
        switch(error.code) {
          case error.PERMISSION_DENIED:
            errorMessage = '位置情報の使用が許可されていません。\n\nブラウザのアドレスバー左側の鍵アイコンをクリックし、位置情報を「許可」に設定してください。'
            break
          case error.POSITION_UNAVAILABLE:
            errorMessage = '位置情報が利用できません。GPS機能が有効になっているか確認してください。'
            break
          case error.TIMEOUT:
            errorMessage = '位置情報の取得がタイムアウトしました。もう一度お試しください。'
            break
        }
        
        alert(errorMessage)
      },
      {
        enableHighAccuracy: true,
        timeout: 10000,
        maximumAge: 0
      }
    )
  }
  
  function handleFacilityClick(facility: Facility) {
    setSelectedFacility(facility)
  }
  
  function handleDelete(facility: Facility) {
    if (confirm(`「${facility.name}」を削除しますか？`)) {
      facilitiesStore.deleteFacility(facility.id)
    }
  }
</script>

{#if $showWelcome}
  <div class="min-h-screen bg-gradient-to-br from-orange-50 to-green-50 flex items-center justify-center p-4">
    <div class="text-center">
      <h1 class="text-6xl font-bold text-primary mb-4">みんなのASOVIVA!</h1>
      <p class="text-2xl text-muted-foreground mb-8">地域スポーツマップ</p>
      <button
        onclick={enterApp}
        class="px-8 py-4 bg-primary text-primary-foreground rounded-lg text-xl font-semibold hover:opacity-90 transition-opacity"
      >
        アプリを始める
      </button>
    </div>
  </div>
{:else}
  <div class="min-h-screen bg-background">
    <header class="bg-card border-b border-border p-4">
      <div class="container mx-auto flex items-center justify-between">
        <div>
          <h1 class="text-2xl font-bold text-primary">みんなのASOVIVA!</h1>
          <p class="text-sm text-muted-foreground">地域スポーツマップ</p>
        </div>
        <div class="flex gap-2">
          <button 
            onclick={toggleAdminMode}
            class="px-4 py-2 border border-border rounded-lg hover:bg-muted transition-colors {$appState.isAdminMode ? 'bg-primary text-primary-foreground' : ''}"
          >
            {$appState.isAdminMode ? '管理者モード ON' : '管理者モード'}
          </button>
          <button 
            onclick={toggleShowFavorites}
            class="px-4 py-2 border border-border rounded-lg hover:bg-muted transition-colors {$appState.showFavorites ? 'bg-secondary text-secondary-foreground' : ''}"
          >
            お気に入り
          </button>
          <button 
            onclick={getCurrentLocation}
            class="px-4 py-2 border border-border rounded-lg hover:bg-muted transition-colors"
          >
            現在地
          </button>
        </div>
      </div>
    </header>
    
    <main class="container mx-auto p-4">
      <div class="grid grid-cols-1 lg:grid-cols-3 gap-4">
        <div class="lg:col-span-2 h-[600px] relative">
          <MapView 
            facilities={$filteredFacilities}
            userLocation={$appState.userLocation}
            isAdminMode={$appState.isAdminMode}
            onFacilityClick={handleFacilityClick}
          />
          <div class="absolute bottom-4 right-4 z-[1000]">
            <MapLegend />
          </div>
        </div>
        
        <div class="space-y-4">
          <div class="bg-card border border-border rounded-lg p-4">
            <div class="flex items-center justify-between mb-4">
              <h2 class="text-xl font-bold">施設一覧 ({$facilitiesStoreValue.length}件)</h2>
              <FacilityFilters 
                selectedTypes={$appState.selectedTypes}
                selectedCongestion={$appState.selectedCongestion}
                onTypeToggle={toggleFacilityType}
                onCongestionToggle={toggleCongestion}
              />
            </div>
            
            <input 
              type="text"
              placeholder="施設名や住所で検索..."
              value={$appState.searchQuery}
              oninput={(e) => setSearchQuery(e.currentTarget.value)}
              class="w-full px-4 py-2 border border-border rounded-lg mb-4"
            />
            
            <div class="max-h-[500px] overflow-y-auto">
              <FacilityList 
                facilities={$filteredFacilities}
                isAdminMode={$appState.isAdminMode}
                onFacilityClick={handleFacilityClick}
                onDelete={handleDelete}
              />
            </div>
          </div>
        </div>
      </div>
    </main>
  </div>
{/if}
