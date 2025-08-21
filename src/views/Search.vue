<template>
  <div>
    <div class="mb-6">
      <h1 class="text-2xl font-bold text-gray-900 mb-4">Pencarian Obat</h1>
      
      <!-- Search Box -->
      <div class="mb-4">
        <SearchBox @search="handleSearch" />
      </div>
      
      <!-- Category Filter -->
      <div class="mb-4">
        <h3 class="text-sm font-medium text-gray-700 mb-2">Filter Kategori:</h3>
        <CategoryFilter />
      </div>
    </div>

    <!-- Search Results -->
    <div class="mb-4 flex items-center justify-between">
      <div class="text-sm text-gray-600">
        <span v-if="obatStore.searchQuery">
          Hasil pencarian untuk "<strong>{{ obatStore.searchQuery }}</strong>"
        </span>
        <span v-if="obatStore.selectedCategory">
          dalam kategori <strong>{{ obatStore.selectedCategory }}</strong>
        </span>
        - {{ filteredObat.length }} obat ditemukan
      </div>
      
      <div class="flex items-center space-x-2">
        <label class="text-sm text-gray-600">Urutkan:</label>
        <select v-model="sortBy" class="text-sm border border-gray-300 rounded px-2 py-1">
          <option value="name">Nama</option>
          <option value="rating">Rating</option>
          <option value="price_low">Harga (Rendah)</option>
          <option value="price_high">Harga (Tinggi)</option>
        </select>
      </div>
    </div>

    <!-- Loading -->
    <div v-if="obatStore.isLoading" class="text-center py-8">
      <LoadingSpinner size="large" text="Mencari obat..." />
    </div>

    <!-- No Results -->
    <div v-else-if="filteredObat.length === 0 && (obatStore.searchQuery || obatStore.selectedCategory)" 
         class="card text-center py-8">
      <Search class="h-12 w-12 text-gray-400 mx-auto mb-4" />
      <h3 class="text-lg font-medium text-gray-900 mb-2">Tidak Ada Hasil</h3>
      <p class="text-gray-600 mb-4">
        Tidak ditemukan obat yang sesuai dengan pencarian Anda.
      </p>
      <button @click="clearFilters" class="btn-primary">
        Hapus Filter
      </button>
    </div>

    <!-- Results Grid -->
    <div v-else class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      <ObatCard
        v-for="obat in sortedObat"
        :key="obat.obat_id"
        :obat="obat"
        @rating-submitted="handleRatingSubmitted"
      />
    </div>

    <!-- Load More -->
    <div v-if="hasMore && !obatStore.isLoading" class="text-center mt-8">
      <button @click="loadMore" class="btn-secondary">
        Muat Lebih Banyak
      </button>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { Search } from 'lucide-vue-next'
import { useObatStore } from '@/stores/obat'
import ObatCard from '@/components/ObatCard.vue'
import SearchBox from '@/components/SearchBox.vue'
import CategoryFilter from '@/components/CategoryFilter.vue'
import LoadingSpinner from '@/components/LoadingSpinner.vue'

const route = useRoute()
const router = useRouter()
const obatStore = useObatStore()

const sortBy = ref('name')
const hasMore = ref(true)

const filteredObat = computed(() => obatStore.filteredObat)

const sortedObat = computed(() => {
  const sorted = [...filteredObat.value]
  
  switch (sortBy.value) {
    case 'rating':
      return sorted.sort((a, b) => b.rating_avg - a.rating_avg)
    case 'price_low':
      return sorted.sort((a, b) => a.harga - b.harga)
    case 'price_high':
      return sorted.sort((a, b) => b.harga - a.harga)
    default:
      return sorted.sort((a, b) => a.nama_obat.localeCompare(b.nama_obat))
  }
})

const handleSearch = (query) => {
  router.push({ query: { ...route.query, search: query || undefined } })
}

const clearFilters = () => {
  obatStore.setSearchQuery('')
  obatStore.setSelectedCategory('')
  router.push({ query: {} })
}

const loadMore = async () => {
  obatStore.pagination.page++
  await obatStore.fetchObat()
}

const handleRatingSubmitted = () => {
  obatStore.fetchObat()
}

// Watch route query changes
watch(() => route.query, (newQuery) => {
  if (newQuery.search) {
    obatStore.setSearchQuery(newQuery.search)
  }
  if (newQuery.category) {
    obatStore.setSelectedCategory(newQuery.category)
  }
}, { immediate: true })

onMounted(async () => {
  await obatStore.fetchObat()
  await obatStore.fetchCategories()
})
</script>