import axios from "axios";

const API_BASE_URL =
  import.meta.env.VITE_API_BASE_URL || "http://localhost:8000";

const api = axios.create({
  baseURL: API_BASE_URL,
  timeout: 10000,
});

// Request interceptor
api.interceptors.request.use(
  (config) => {
    // Add auth token if available
    const token = localStorage.getItem("token");
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// Response interceptor
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      // Handle unauthorized
      localStorage.removeItem("token");
      window.location.href = "/login";
    }
    return Promise.reject(error);
  }
);

export const obatAPI = {
  // Get all medicines
  getAllObat: (params = {}) => api.get("/api/obat", { params }),

  // Get medicine detail
  getObatDetail: (id) => api.get(`/api/obat/${id}`),

  // Get similar medicines
  getSimilarObat: (id, limit = 5) =>
    api.get(`/api/obat/${id}/similar`, { params: { limit } }),

  // Get user recommendations
  getUserRecommendations: (userId, limit = 10, method = "hybrid") =>
    api.get(`/api/recommendations/${userId}`, {
      params: { limit, method },
    }),

  // Add rating
  addRating: (data) => api.post("/api/ratings", data),

  // Get categories
  getCategories: () => api.get("/api/categories"),

  // Get stats
  getStats: () => api.get("/api/stats"),
};

export default api;
