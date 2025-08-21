<template>
  <div id="app" class="min-h-screen bg-gray-50">
    <!-- Navigation -->
    <nav class="bg-white shadow-lg border-b">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="flex justify-between h-16">
          <div class="flex items-center">
            <router-link to="/" class="flex items-center space-x-2">
              <Pill class="h-8 w-8 text-primary-600" />
              <span class="text-xl font-bold text-gray-900">ObatRecommend</span>
            </router-link>
          </div>
          
          <div class="flex items-center space-x-4">
            <router-link
              to="/"
              class="text-gray-600 hover:text-primary-600 px-3 py-2 rounded-md text-sm font-medium transition-colors"
              :class="{ 'text-primary-600 bg-primary-50': $route.name === 'Home' }"
            >
              Beranda
            </router-link>
            <router-link
              to="/search"
              class="text-gray-600 hover:text-primary-600 px-3 py-2 rounded-md text-sm font-medium transition-colors"
              :class="{ 'text-primary-600 bg-primary-50': $route.name === 'Search' }"
            >
              Pencarian
            </router-link>
            <router-link
              to="/recommendations"
              class="text-gray-600 hover:text-primary-600 px-3 py-2 rounded-md text-sm font-medium transition-colors"
              :class="{ 'text-primary-600 bg-primary-50': $route.name === 'Recommendations' }"
            >
              Rekomendasi
            </router-link>
            
            <div class="flex items-center space-x-2 text-sm text-gray-600">
              <User class="h-4 w-4" />
              <span>{{ userStore.userName }}</span>
            </div>
          </div>
        </div>
      </div>
    </nav>

    <!-- Main Content -->
    <main class="max-w-7xl mx-auto py-6 px-4 sm:px-6 lg:px-8">
      <router-view />
    </main>

    <!-- Footer -->
    <footer class="bg-white border-t mt-16">
      <div class="max-w-7xl mx-auto py-6 px-4 sm:px-6 lg:px-8">
        <div class="text-center text-gray-600">
          <p>&copy; 2024 ObatRecommend. Sistem Rekomendasi Obat dengan Collaborative Filtering.</p>
        </div>
      </div>
    </footer>
  </div>
</template>

<script setup>
import { Pill, User } from 'lucide-vue-next'
import { useUserStore } from '@/stores/user'

const userStore = useUserStore()
</script>

<style scoped></style>
