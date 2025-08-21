<template>
  <div class="card hover:shadow-md transition-shadow cursor-pointer" @click="goToDetail">
    <div class="flex justify-between items-start mb-3">
      <div class="flex-1">
        <h3 class="text-lg font-semibold text-gray-900 mb-1">{{ obat.nama_obat }}</h3>
        <span class="inline-block px-2 py-1 bg-primary-100 text-primary-800 text-xs font-medium rounded-full">
          {{ obat.kategori }}
        </span>
      </div>
      <div class="text-right">
        <div class="flex items-center text-yellow-500 mb-1">
          <Star class="h-4 w-4 mr-1" :class="{ 'fill-current': obat.rating_avg >= 1 }" />
          <span class="text-sm font-medium">{{ obat.rating_avg }}</span>
        </div>
        <div class="text-sm text-gray-500">{{ obat.stok }} stok</div>
      </div>
    </div>
    
    <p class="text-gray-600 text-sm mb-3">{{ obat.indikasi }}</p>
    
    <div class="flex justify-between items-center">
      
      <div class="flex space-x-2">
        <button
          @click.stop="showRatingModal = true"
          class="btn-secondary text-sm py-1 px-3"
        >
          <Star class="h-4 w-4 mr-1" />
          Rate
        </button>
      </div>
    </div>

    <!-- Predicted Rating (jika ada) -->
    <div v-if="obat.predicted_rating" class="mt-3 p-2 bg-green-50 rounded-md">
      <div class="text-xs text-green-700">
        <TrendingUp class="h-3 w-3 inline mr-1" />
        Prediksi rating untuk Anda: <strong>{{ obat.predicted_rating }}</strong>
        <span v-if="obat.confidence_score" class="ml-1">
          ({{ Math.round(obat.confidence_score * 100) }}% confidence)
        </span>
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
</template>

<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { Star, ShoppingCart, TrendingUp } from 'lucide-vue-next'
import RatingModal from './RatingModal.vue'

const props = defineProps({
  obat: {
    type: Object,
    required: true
  }
})

const emit = defineEmits(['rating-submitted'])
const router = useRouter()
const showRatingModal = ref(false)

const formatPrice = (price) => {
  return new Intl.NumberFormat('id-ID').format(price)
}

const goToDetail = () => {
  router.push(`/obat/${props.obat.obat_id}`)
}

const addToCart = () => {
  // Implementasi add to cart
  alert(`${props.obat.nama_obat} ditambahkan ke keranjang`)
}

const handleRatingSubmitted = () => {
  showRatingModal.value = false
  emit('rating-submitted')
}
</script>