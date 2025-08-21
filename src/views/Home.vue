<!-- src/views/Home.vue -->
<template>
  <div>
    <!-- Hero Section -->
    <div class="bg-gradient-to-r from-primary-600 to-primary-700 text-white rounded-lg p-8 mb-8">
      <div class="max-w-2xl">
        <h1 class="text-3xl font-bold mb-4">Temukan Obat yang Tepat untuk Anda</h1>
        <p class="text-lg mb-6">
          Sistem rekomendasi obat menggunakan teknologi AI untuk memberikan saran obat 
          yang sesuai dengan kebutuhan dan riwayat Anda.
        </p>
        <div class="flex space-x-4">
          <router-link to="/search" class="bg-white text-primary-600 px-6 py-2 rounded-lg font-medium hover:bg-gray-100 transition-colors">
            Cari Obat
          </router-link>
          <router-link to="/recommendations" class="border border-white text-white px-6 py-2 rounded-lg font-medium hover:bg-white hover:text-primary-600 transition-colors">
            Dapatkan Rekomendasi
          </router-link>
        </div>
      </div>
    </div>

    <!-- Stats Section -->
    <div class="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
      <div class="card text-center">
        <Pill class="h-8 w-8 text-primary-600 mx-auto mb-2" />
        <div class="text-2xl font-bold text-gray-900">{{ stats.total_obat || 0 }}</div>
        <div class="text-sm text-gray-600">Jenis Obat</div>
      </div>
      <div class="card text-center">
        <Grid class="h-8 w-8 text-primary-600 mx-auto mb-2" />
        <div class="text-2xl font-bold text-gray-900">{{ stats.total_categories || 0 }}</div>
        <div class="text-sm text-gray-600">Kategori</div>
      </div>
      <div class="card text-center">
        <Users class="h-8 w-8 text-primary-600 mx-auto mb-2" />
        <div class="text-2xl font-bold text-gray-900">{{ stats.total_users || 0 }}</div>
        <div class="text-sm text-gray-600">Pengguna</div>
      </div>
      <div class="card text-center">
        <Star class="h-8 w-8 text-primary-600 mx-auto mb-2" />
        <div class="text-2xl font-bold text-gray-900">{{ stats.total_ratings || 0 }}</div>
        <div class="text-sm text-gray-600">Rating</div>
      </div>
    </div>

    <!-- Popular Medicines -->
    <section class="mb-8">
      <div class="flex items-center justify-between mb-4">
        <h2 class="text-2xl font-bold text-gray-900">Obat Populer</h2>
        <router-link to="/search" class="text-primary-600 hover:text-primary-700 font-medium">
          Lihat Semua
        </router-link>
      </div>
      
      <div v-if="obatStore.isLoading" class="text-center py-8">
        <LoadingSpinner size="large" text="Memuat obat populer..." />
      </div>
      
      <div v-else class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <ObatCard
          v-for="obat in popularObat"
          :key="obat.obat_id"
          :obat="obat"
          @rating-submitted="handleRatingSubmitted"
        />
      </div>
    </section>

    <!-- Recommendations Section -->
    <section class="mb-8">
      <div class="flex items-center justify-between mb-4">
        <h2 class="text-2xl font-bold text-gray-900">Rekomendasi untuk Anda</h2>
        <router-link to="/recommendations" class="text-primary-600 hover:text-primary-700 font-medium">
          Lihat Semua
        </router-link>
      </div>
      
      <div v-if="loadingRecommendations" class="text-center py-8">
        <LoadingSpinner size="large" text="Memuat rekomendasi..." />
      </div>
      
      <div v-else-if="personalRecommendations.length === 0" class="card text-center py-8">
        <Bot class="h-12 w-12 text-gray-400 mx-auto mb-4" />
        <h3 class="text-lg font-medium text-gray-900 mb-2">Belum Ada Rekomendasi</h3>
        <p class="text-gray-600 mb-4">
          Berikan rating pada beberapa obat untuk mendapatkan rekomendasi yang dipersonalisasi
        </p>
        <router-link to="/search" class="btn-primary">
          Mulai Rating Obat
        </router-link>
      </div>
      
      <div v-else class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <ObatCard
          v-for="obat in personalRecommendations.slice(0, 6)"
          :key="obat.obat_id"
          :obat="obat"
          @rating-submitted="refreshRecommendations"
        />
      </div>
    </section>

    <!-- Categories -->
    <section>
      <h2 class="text-2xl font-bold text-gray-900 mb-4">Kategori Obat</h2>
      <div class="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
        <router-link
          v-for="category in categories"
          :key="category"
          :to="`/search?category=${encodeURIComponent(category)}`"
          class="card text-center hover:shadow-md transition-shadow"
        >
          <div class="text-primary-600 mb-2">
            <Pill class="h-8 w-8 mx-auto" />
          </div>
          <div class="font-medium text-gray-900">{{ category }}</div>
        </router-link>
      </div>
    </section>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { Pill, Grid, Users, Star, Bot } from 'lucide-vue-next'
import { useObatStore } from '@/stores/obat'
import { useUserStore } from '@/stores/user'
import { obatAPI } from '@/services/api'
import ObatCard from '@/components/ObatCard.vue'
import LoadingSpinner from '@/components/LoadingSpinner.vue'

const obatStore = useObatStore()
const userStore = useUserStore()

const stats = ref({})
const personalRecommendations = ref([])
const loadingRecommendations = ref(false)

const popularObat = computed(() => 
  obatStore.obatList.slice(0, 6)
)

const categories = computed(() => 
  obatStore.categories.slice(0, 8)
)

const fetchStats = async () => {
  try {
    const response = await obatAPI.getStats()
    stats.value = response.data
  } catch (error) {
    console.error('Failed to fetch stats:', error)
  }
}

const fetchPersonalRecommendations = async () => {
  if (!userStore.userId) return
  
  loadingRecommendations.value = true
  try {
    await obatStore.fetchRecommendations(userStore.userId, 6)
    personalRecommendations.value = obatStore.recommendations
  } catch (error) {
    console.error('Failed to fetch recommendations:', error)
  } finally {
    loadingRecommendations.value = false
  }
}

const refreshRecommendations = () => {
  fetchPersonalRecommendations()
}

const handleRatingSubmitted = () => {
  obatStore.fetchObat()
  fetchPersonalRecommendations()
}

onMounted(async () => {
  await Promise.all([
    obatStore.fetchObat({ limit: 6 }),
    obatStore.fetchCategories(),
    fetchStats(),
    fetchPersonalRecommendations()
  ])
})
</script>