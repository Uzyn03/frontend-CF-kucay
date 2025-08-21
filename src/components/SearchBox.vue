<template>
  <div class="relative">
    <div class="relative">
      <Search class="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
      <input
        v-model="searchQuery"
        @input="handleSearch"
        type="text"
        placeholder="Cari obat, kategori, atau indikasi..."
        class="input-field pl-10 pr-4"
      />
      <button
        v-if="searchQuery"
        @click="clearSearch"
        class="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600"
      >
        <X class="h-5 w-5" />
      </button>
    </div>
    
    <!-- Search Suggestions -->
    <div
      v-if="showSuggestions && suggestions.length > 0"
      class="absolute top-full left-0 right-0 bg-white border border-gray-200 rounded-md shadow-lg mt-1 z-10"
    >
      <div
        v-for="suggestion in suggestions"
        :key="suggestion"
        @click="selectSuggestion(suggestion)"
        class="px-4 py-2 hover:bg-gray-50 cursor-pointer text-sm border-b border-gray-100 last:border-b-0"
      >
        {{ suggestion }}
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, watch } from 'vue'
import { Search, X } from 'lucide-vue-next'
import { useObatStore } from '@/stores/obat'

const emit = defineEmits(['search'])

const obatStore = useObatStore()
const searchQuery = ref('')
const showSuggestions = ref(false)

// Mock suggestions - in real app, get from API
const mockSuggestions = [
  'Paracetamol', 'Amoxicillin', 'Batuk', 'Demam', 'Sakit kepala',
  'Analgesik', 'Antibiotik', 'Antasida', 'Vitamin'
]

const suggestions = computed(() => {
  if (!searchQuery.value || searchQuery.value.length < 2) return []
  
  return mockSuggestions.filter(item =>
    item.toLowerCase().includes(searchQuery.value.toLowerCase())
  ).slice(0, 5)
})

let searchTimeout = null

const handleSearch = () => {
  clearTimeout(searchTimeout)
  showSuggestions.value = true
  
  searchTimeout = setTimeout(() => {
    obatStore.setSearchQuery(searchQuery.value)
    emit('search', searchQuery.value)
    showSuggestions.value = false
  }, 300)
}

const selectSuggestion = (suggestion) => {
  searchQuery.value = suggestion
  showSuggestions.value = false
  obatStore.setSearchQuery(suggestion)
  emit('search', suggestion)
}

const clearSearch = () => {
  searchQuery.value = ''
  showSuggestions.value = false
  obatStore.setSearchQuery('')
  emit('search', '')
}

// Hide suggestions when clicking outside
const handleClickOutside = () => {
  showSuggestions.value = false
}

document.addEventListener('click', handleClickOutside)
</script>