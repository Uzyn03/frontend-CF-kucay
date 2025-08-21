import { defineStore } from "pinia";
import { obatAPI } from "@/services/api";

export const useObatStore = defineStore("obat", {
  state: () => ({
    obatList: [],
    currentObat: null,
    recommendations: [],
    similarObat: [],
    categories: [],
    loading: false,
    error: null,
    searchQuery: "",
    selectedCategory: "",
    pagination: {
      page: 1,
      limit: 20,
      total: 0,
    },
  }),

  getters: {
    filteredObat: (state) => {
      let filtered = state.obatList;

      if (state.searchQuery) {
        const query = state.searchQuery.toLowerCase();
        filtered = filtered.filter(
          (obat) =>
            obat.nama_obat.toLowerCase().includes(query) ||
            obat.kategori.toLowerCase().includes(query) ||
            obat.indikasi.toLowerCase().includes(query)
        );
      }

      if (state.selectedCategory) {
        filtered = filtered.filter(
          (obat) => obat.kategori === state.selectedCategory
        );
      }

      return filtered;
    },

    isLoading: (state) => state.loading,
  },

  actions: {
    async fetchObat(params = {}) {
      this.loading = true;
      this.error = null;

      try {
        const response = await obatAPI.getAllObat({
          skip: (this.pagination.page - 1) * this.pagination.limit,
          limit: this.pagination.limit,
          search: this.searchQuery,
          ...params,
        });

        this.obatList = response.data;
        this.loading = false;
      } catch (error) {
        this.error = error.response?.data?.detail || "Failed to fetch obat";
        this.loading = false;
      }
    },

    async fetchObatDetail(id) {
      this.loading = true;

      try {
        const response = await obatAPI.getObatDetail(id);
        this.currentObat = response.data;
        this.loading = false;
      } catch (error) {
        this.error =
          error.response?.data?.detail || "Failed to fetch obat detail";
        this.loading = false;
      }
    },

    async fetchRecommendations(userId, limit = 10, method = "hybrid") {
      this.loading = true;

      try {
        const response = await obatAPI.getUserRecommendations(
          userId,
          limit,
          method
        );
        this.recommendations = response.data;
        this.loading = false;
      } catch (error) {
        this.error =
          error.response?.data?.detail || "Failed to fetch recommendations";
        this.loading = false;
      }
    },

    async fetchSimilarObat(obatId, limit = 5) {
      try {
        const response = await obatAPI.getSimilarObat(obatId, limit);
        this.similarObat = response.data;
      } catch (error) {
        this.error =
          error.response?.data?.detail || "Failed to fetch similar obat";
      }
    },

    async fetchCategories() {
      try {
        const response = await obatAPI.getCategories();
        this.categories = response.data.categories;
      } catch (error) {
        this.error =
          error.response?.data?.detail || "Failed to fetch categories";
      }
    },

    async addRating(ratingData) {
      try {
        await obatAPI.addRating(ratingData);
        // Refresh current obat data
        if (this.currentObat?.obat_id === ratingData.obat_id) {
          await this.fetchObatDetail(ratingData.obat_id);
        }
      } catch (error) {
        this.error = error.response?.data?.detail || "Failed to add rating";
        throw error;
      }
    },

    setSearchQuery(query) {
      this.searchQuery = query;
    },

    setSelectedCategory(category) {
      this.selectedCategory = category;
    },

    clearError() {
      this.error = null;
    },
  },
});
