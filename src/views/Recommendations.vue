<template>
  <div>
    <!-- Header -->
    <div class="mb-8">
      <h1 class="text-2xl font-bold text-gray-900 mb-4">Rekomendasi untuk Anda</h1>
      <p class="text-gray-600">
        Rekomendasi obat yang dipersonalisasi berdasarkan preferensi dan riwayat rating Anda.
      </p>
    </div>

    <!-- Method Selection -->
    <div class="card mb-6">
      <h3 class="text-lg font-semibold mb-4">Metode Rekomendasi</h3>
      <div class="flex flex-wrap gap-4">
        <button
          @click="selectedMethod = 'hybrid'"
          class="px-4 py-2 rounded-lg font-medium transition-colors"
          :class="selectedMethod === 'hybrid' ? 
            'bg-primary-600 text-white' : 
            'bg-gray-200 text-gray-700 hover:bg-gray-300'"
        >
          <Zap class="h-4 w-4 inline mr-2" />
          Hybrid (Direkomendasikan)
        </button>
        <button
          @click="selectedMethod = 'user_based'"
          class="px-4 py-2 rounded-lg font-medium transition-colors"
          :class="selectedMethod === 'user_based' ? 
            'bg-primary-600 text-white' : 
            'bg-gray-200 text-gray-700 hover:bg-gray-300'"
        >
          <Users class="h-4 w-4 inline mr-2" />
          Berdasarkan User
        </button>
        <button
          @click="selectedMethod = 'item_based'"
          class="px-4 py-2 rounded-lg font-medium transition-colors"
          :class="selectedMethod === 'item_based' ? 
            'bg-primary-600 text-white' : 
            'bg-gray-200 text-gray-700 hover:bg-gray-300'"
        >
          <Package class="h-4 w-4 inline mr-2" />
          Berdasarkan Item
        </button>
      </div>
      
      <!-- Method Description -->
      <div class="mt-4 p-4 bg-gray-50 rounded-lg">
        <div class="text-sm text-gray-700">
          <div v-if="selectedMethod === 'hybrid'">
            <strong>Hybrid:</strong> Menggabungkan rekomendasi berdasarkan user dan item untuk hasil terbaik.
          </div>
          <div v-else-if="selectedMethod === 'user_based'">
            <strong>User-based:</strong> Merekomendasikan obat berdasarkan pengguna dengan preferensi serupa.
          </div>
          <div v-else>
            <strong>Item-based:</strong> Merekomendasikan obat yang serupa dengan yang Anda sukai.
          </div>
        </div>
      </div>
    </div>

    <!-- Loading -->
    <div v-if="loading" class="text-center py-8">
      <LoadingSpinner size="large" text="Memuat rekomendasi..." />
    </div>

    <!-- No Recommendations -->
    <div v-else-if="recommendations.length === 0" class="card text-center py-12">
      <Bot class="h-16 w-16 text-gray-400 mx-auto mb-4" />
      <h3 class="text-xl font-semibold text-gray-900 mb-4">Belum Ada Rekomendasi</h3>
      <p class="text-gray-600 mb-6 max-w-md mx-auto">
        Untuk mendapatkan rekomendasi yang dipersonalisasi, mulai dengan memberikan rating 
        pada beberapa obat yang pernah Anda gunakan.
      </p>
      <div class="space-y-3">
        <router-link to="/search" class="btn-primary">
          Mulai Rating Obat
        </router-link>
        <div class="text-sm text-gray-500">
          Atau lihat obat populer di beranda
        </div>
      </div>
    </div>

    <!-- Recommendations Grid -->
    <div v-else>
      <div class="flex items-center justify-between mb-6">
        <div class="text-sm text-gray-600">
          {{ recommendations.length }} rekomendasi ditemukan
        </div>
        <button @click="refreshRecommendations" class="btn-secondary text-sm">
          <RefreshCw class="h-4 w-4 mr-2" />
          Refresh
        </button>
      </div>

      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <ObatCard
          v-for="(obat, index) in recommendations"
          :key="obat.obat_id"
          :obat="obat"
          @rating-submitted="handleRatingSubmitted"
        >
          <!-- Recommendation Badge -->
          <template #badge>
            <div class="absolute top-3 right-3 bg-green-500 text-white text-xs px-2 py-1 rounded-full">
              #{{ index + 1 }}
            </div>
          </template>
        </ObatCard>
      </div>

      <!-- Load More -->
      <div v-if="canLoadMore" class="text-center mt-8">
        <button @click="loadMore" :disabled="loading" class="btn-secondary">
          <span v-if="loading">Memuat...</span>
          <span v-else>Muat Lebih Banyak</span>
        </button>
      </div>
    </div>

    <!-- Explanation -->
    <div class="card mt-8">
      <h3 class="text-lg font-semibold mb-4">Bagaimana Cara Kerja Rekomendasi?</h3>
      <div class="space-y-4 text-sm text-gray-700">
        <div class="flex items-start space-x-3">
          <div class="bg-primary-100 p-2 rounded-full">
            <Database class="h-4 w-4 text-primary-600" />
          </div>
          <div>
            <div class="font-medium mb-1">Analisis Data</div>
            <div>Sistem menganalisis pola rating dan preferensi dari semua pengguna.</div>
          </div>
        </div>
        
        <div class="flex items-start space-x-3">
          <div class="bg-primary-100 p-2 rounded-full">
            <Brain class="h-4 w-4 text-primary-600" />
          </div>
          <div>
            <div class="font-medium mb-1">Machine Learning</div>
            <div>Menggunakan algoritma Collaborative Filtering untuk menemukan pola.</div>
          </div>
        </div>
        
        <div class="flex items-start space-x-3">
          <div class="bg-primary-100 p-2 rounded-full">
            <Target class="h-4 w-4 text-primary-600" />
          </div>
          <div>
            <div class="font-medium mb-1">Personalisasi</div>
            <div>Memberikan rekomendasi yang disesuaikan dengan profil unik Anda.</div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted, watch } from 'vue'
import { 
  Zap, Users, Package, Bot, RefreshCw, Database, Brain, Target 
} from 'lucide-vue-next'
import { useObatStore } from '@/stores/obat'
import { useUserStore } from '@/stores/user'
import ObatCard from '@/components/ObatCard.vue'
import LoadingSpinner from '@/components/LoadingSpinner.vue'

const obatStore = useObatStore()
const userStore = useUserStore()

const selectedMethod = ref('hybrid')
const loading = ref(false)
const canLoadMore = ref(false)
const currentLimit = ref(12)

const recommendations = computed(() => obatStore.recommendations)

const fetchRecommendations = async () => {
  if (!userStore.userId) return
  
  loading.value = true
  try {
    await obatStore.fetchRecommendations(
      userStore.userId,
      currentLimit.value,
      selectedMethod.value
    )
    canLoadMore.value = recommendations.value.length === currentLimit.value
  } catch (error) {
    console.error('Failed to fetch recommendations:', error)
  } finally {
    loading.value = false
  }
}

const refreshRecommendations = () => {
  currentLimit.value = 12
  fetchRecommendations()
}

const loadMore = () => {
  currentLimit.value += 6
  fetchRecommendations()
}

const handleRatingSubmitted = () => {
  fetchRecommendations()
}

watch(selectedMethod, () => {
  currentLimit.value = 12
  fetchRecommendations()
})

onMounted(() => {
  fetchRecommendations()
})
</script>