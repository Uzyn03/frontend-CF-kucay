<template>
  <div class="flex items-center justify-center" :class="size === 'large' ? 'py-12' : 'py-4'">
    <div class="animate-spin rounded-full border-4 border-gray-200 border-t-primary-600"
         :class="size === 'large' ? 'h-12 w-12' : 'h-6 w-6'">
    </div>
    <span v-if="text" class="ml-2 text-gray-600">{{ text }}</span>
  </div>
</template>

<script setup>
defineProps({
  size: {
    type: String,
    default: 'normal', // 'normal' | 'large'
  },
  text: {
    type: String,
    default: ''
  }
})
</script>