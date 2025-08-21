<template>
  <div class="flex flex-wrap gap-2">
    <button
      @click="selectCategory('')"
      class="px-3 py-1 rounded-full text-sm font-medium transition-colors"
      :class="selectedCategory === '' ? 
        'bg-primary-600 text-white' : 
        'bg-gray-200 text-gray-700 hover:bg-gray-300'"
    >
      Semua
    </button>
    
    <button
      v-for="category in categories"
      :key="category"
      @click="selectCategory(category)"
      class="px-3 py-1 rounded-full text-sm font-medium transition-colors"
      :class="selectedCategory === category ? 
        'bg-primary-600 text-white' : 
        'bg-gray-200 text-gray-700 hover:bg-gray-300'"
    >
      {{ category }}
    </button>
  </div>
</template>

<script setup>
import { computed, onMounted } from 'vue'
import { useObatStore } from '@/stores/obat'

const obatStore = useObatStore()

const categories = computed(() => obatStore.categories)
const selectedCategory = computed(() => obatStore.selectedCategory)

const selectCategory = (category) => {
  obatStore.setSelectedCategory(category)
}

onMounted(() => {
  obatStore.fetchCategories()
})
</script>