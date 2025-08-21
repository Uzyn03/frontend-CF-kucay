<template>
  <div v-if="obatStore.isLoading" class="text-center py-8">
    <LoadingSpinner size="large" text="Memuat detail obat..." />
  </div>
  
  <div v-else-if="obat" class="max-w-4xl mx-auto">
    <!-- Breadcrumb -->
    <nav class="text-sm text-gray-600 mb-6">
      <router-link to="/" class="hover:text-primary-600">Beranda</router-link>
      <span class="mx-2">/</span>
      <router-link to="/search" class="hover:text-primary-600">Pencarian</router-link>
      <span class="mx-2">/</span>
      <span>{{ obat.nama_obat }}</span>
    </nav>

    <!-- Main Content -->
    <div class="grid grid-cols-1 lg:grid-cols-3 gap-8">
      <!-- Left Column - Main Info -->
      <div class="lg:col-span-2">
        <div class="card">
          <!-- Header -->
          <div class="flex justify-between items-start mb-6">
            <div class="flex-1">
              <h1 class="text-3xl font-bold text-gray-900 mb-2">{{ obat.nama_obat }}</h1>
              <div class="flex items-center space-x-4 mb-4">
                <span class="inline-block px-3 py-1 bg-primary-100 text-primary-800 text-sm font-medium rounded-full">
                  {{ obat.kategori }}
                </span>
                <div class="flex items-center text-yellow-500">
                  <Star class="h-5 w-5 mr-1 fill-current" />
                  <span class="font-medium">{{ obat.rating_avg }}</span>
                  <span class="text-gray-500 ml-1">({{ totalRatings }} rating)</span>
                </div>
              </div>
            </div>
            
            <div class="text-right">
              <div class="text-2xl font-bold text-primary-600 mb-2">
                Rp {{ formatPrice(obat.harga) }}
              </div>
              <div class="text-sm text-gray-500">
                <Package class="h-4 w-4 inline mr-1" />
                {{ obat.stok }} stok tersedia
              </div>
            </div>
          </div>

          <!-- Description -->
          <div class="mb-6">
            <h3 class="text-lg font-semibold mb-3">Indikasi & Kegunaan</h3>
            <p class="text-gray-700">{{ obat.indikasi }}</p>
          </div>

          <!-- Actions -->
          <div class="flex space-x-4">
            <button @click="addToCart" class="btn-primary flex items-center">
              <ShoppingCart class="h-5 w-5 mr-2" />
              Tambah ke Keranjang
            </button>
            <button @click="showRatingModal = true" class="btn-secondary flex items-center">
              <Star class="h-5 w-5 mr-2" />
              Beri Rating
            </button>
            <button @click="addToWishlist" class="btn-secondary flex items-center">
              <Heart class="h-5 w-5 mr-2" />
              Simpan
            </button>
          </div>
        </div>

        <!-- User Prediction -->
        <div v-if="userPrediction" class="card mt-6">
          <div class="flex items-center mb-4">
            <Bot class="h-6 w-6 text-primary-600 mr-2" />
            <h3 class="text-lg font-semibold">Prediksi untuk Anda</h3>
          </div>
          <div class="bg-green-50 p-4 rounded-lg">
            <div class="flex items-center justify-between">
              <div>
                <div class="text-sm text-green-700 mb-1">Rating yang diprediksi</div>
                <div class="flex items-center">
                  <span class="text-2xl font-bold text-green-800">{{ userPrediction.predicted_rating }}</span>
                  <div class="ml-2 flex">
                    <Star
                      v-for="star in 5"
                      :key="star"
                      class="h-4 w-4"
                      :class="star <= Math.round(userPrediction.predicted_rating) ? 
                        'text-yellow-400 fill-current' : 'text-gray-300'"
                    />
                  </div>
                </div>
              </div>
              <div class="text-right">
                <div class="text-sm text-green-700">Tingkat kepercayaan</div>
                <div class="text-lg font-semibold text-green-800">
                  {{ Math.round(userPrediction.confidence_score * 100) }}%
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- Right Column - Similar Items -->
      <div class="lg:col-span-1">
        <div class="card">
          <h3 class="text-lg font-semibold mb-4 flex items-center">
            <Layers class="h-5 w-5 mr-2" />
            Obat Serupa
          </h3>
          
          <div v-if="similarObat.length === 0" class="text-center py-4 text-gray-500">
            Memuat obat serupa...
          </div>
          
          <div v-else class="space-y-4">
            <div
              v-for="similar in similarObat"
              :key="similar.obat_id"
              @click="goToObat(similar.obat_id)"
              class="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow cursor-pointer"
            >
              <h4 class="font-medium text-gray-900 mb-1">{{ similar.nama_obat }}</h4>
              <p class="text-sm text-gray-600 mb-2">{{ similar.kategori }}</p>
              <div class="text-xs text-primary-600">
                {{ Math.round(similar.similarity_score * 100) }}% kesamaan
              </div>
            </div>
          </div>
        </div>

        <!-- Quick Stats -->
        <div class="card mt-6">
          <h3 class="text-lg font-semibold mb-4">Informasi Cepat</h3>
          <div class="space-y-3">
            <div class="flex justify-between">
              <span class="text-gray-600">Kategori</span>
              <span class="font-medium">{{ obat.kategori }}</span>
            </div>
            <div class="flex justify-between">
              <span class="text-gray-600">Rating Rata-rata</span>
              <span class="font-medium">{{ obat.rating_avg }}/5.0</span>
            </div>
            <div class="flex justify-between">
              <span class="text-gray-600">Stok</span>
              <span class="font-medium" :class="obat.stok < 10 ? 'text-red-600' : 'text-green-600'">
                {{ obat.stok }} unit
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Rating Modal -->
    <RatingModal
      v-if="showRatingModal"
      :obat="obat"
      @close="showRatingModal = false"
      @rating-submitted="handleRatingSubmitted"
    />
  </div>

  <!-- Not Found -->
  <div v-else class="text-center py-12">
    <AlertCircle class="h-12 w-12 text-gray-400 mx-auto mb-4" />
    <h2 class="text-xl font-semibold text-gray-900 mb-2">Obat Tidak Ditemukan</h2>
    <p class="text-gray-600 mb-4">Obat yang Anda cari tidak tersedia.</p>
    <router-link to="/search" class="btn-primary">
      Kembali ke Pencarian
    </router-link>
  </div>
</template>

<script setup>
import { ref, computed, onMounted, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { 
  Star, Package, ShoppingCart, Heart, Bot, Layers, AlertCircle 
} from 'lucide-vue-next'
import { useObatStore } from '@/stores/obat'
import { useUserStore } from '@/stores/user'
import LoadingSpinner from '@/components/LoadingSpinner.vue'
import RatingModal from '@/components/RatingModal.vue'

const route = useRoute()
const router = useRouter()
const obatStore = useObatStore()
const userStore = useUserStore()

const showRatingModal = ref(false)
const userPrediction = ref(null)
const totalRatings = ref(128) // Mock data

const obat = computed(() => obatStore.currentObat)
const similarObat = computed(() => obatStore.similarObat)

const formatPrice = (price) => {
  return new Intl.NumberFormat('id-ID').format(price)
}

const addToCart = () => {
  alert(`${obat.value.nama_obat} ditambahkan ke keranjang`)
}

const addToWishlist = () => {
  alert(`${obat.value.nama_obat} disimpan ke wishlist`)
}

const goToObat = (obatId) => {
  router.push(`/obat/${obatId}`)
}

const handleRatingSubmitted = () => {
  showRatingModal.value = false
  obatStore.fetchObatDetail(route.params.id)
}

const fetchUserPrediction = async () => {
  // Mock prediction - in real app, call prediction API
  if (userStore.userId && obat.value) {
    userPrediction.value = {
      predicted_rating: 4.2,
      confidence_score: 0.85
    }
  }
}

watch(() => route.params.id, async (newId) => {
  if (newId) {
    await obatStore.fetchObatDetail(newId)
    await obatStore.fetchSimilarObat(newId)
    await fetchUserPrediction()
  }
}, { immediate: true })

onMounted(async () => {
  const obatId = route.params.id
  if (obatId) {
    await obatStore.fetchObatDetail(obatId)
    await obatStore.fetchSimilarObat(obatId)
    await fetchUserPrediction()
  }
})
</script>