<template>
  <div class="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50" @click="$emit('close')">
    <div class="bg-white rounded-lg p-6 w-full max-w-md mx-4" @click.stop>
      <div class="flex justify-between items-center mb-4">
        <h3 class="text-lg font-semibold">Beri Rating</h3>
        <button @click="$emit('close')" class="text-gray-400 hover:text-gray-600">
          <X class="h-5 w-5" />
        </button>
      </div>
      
      <div class="mb-4">
        <h4 class="font-medium text-gray-900">{{ obat.nama_obat }}</h4>
        <p class="text-sm text-gray-600">{{ obat.kategori }}</p>
      </div>
      
      <div class="mb-4">
        <label class="block text-sm font-medium text-gray-700 mb-2">Rating</label>
        <div class="flex space-x-1">
          <button
            v-for="star in 5"
            :key="star"
            @click="rating = star"
            class="text-2xl transition-colors"
            :class="star <= rating ? 'text-yellow-400' : 'text-gray-300'"
          >
            <Star class="h-6 w-6" :class="{ 'fill-current': star <= rating }" />
          </button>
        </div>
      </div>
      
      <div class="mb-4">
        <label class="block text-sm font-medium text-gray-700 mb-2">Review (Opsional)</label>
        <textarea
          v-model="review"
          class="input-field h-20"
          placeholder="Bagikan pengalaman Anda dengan obat ini..."
        ></textarea>
      </div>
      
      <div class="flex space-x-3">
        <button @click="$emit('close')" class="btn-secondary flex-1">
          Batal
        </button>
        <button @click="submitRating" :disabled="!rating || submitting" class="btn-primary flex-1">
          <span v-if="submitting">Menyimpan...</span>
          <span v-else>Kirim Rating</span>
        </button>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { Star, X } from 'lucide-vue-next'
import { useObatStore } from '@/stores/obat'
import { useUserStore } from '@/stores/user'

const props = defineProps({
  obat: {
    type: Object,
    required: true
  }
})

const emit = defineEmits(['close', 'rating-submitted'])

const obatStore = useObatStore()
const userStore = useUserStore()

const rating = ref(0)
const review = ref('')
const submitting = ref(false)

const submitRating = async () => {
  if (!rating.value) return
  
  submitting.value = true
  
  try {
    await obatStore.addRating({
      user_id: userStore.userId,
      obat_id: props.obat.obat_id,
      rating: rating.value,
      review: review.value || null
    })
    
    emit('rating-submitted')
  } catch (error) {
    alert('Gagal menyimpan rating. Silakan coba lagi.')
  } finally {
    submitting.value = false
  }
}
</script>