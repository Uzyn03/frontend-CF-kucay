import { defineStore } from "pinia";

export const useUserStore = defineStore("user", {
  state: () => ({
    currentUser: {
      id: 1, // Dummy user ID
      name: "User Demo",
      email: "user@demo.com",
    },
    isAuthenticated: true, // Untuk demo purposes
  }),

  getters: {
    userId: (state) => state.currentUser?.id,
    userName: (state) => state.currentUser?.name,
  },

  actions: {
    login(userData) {
      this.currentUser = userData;
      this.isAuthenticated = true;
      localStorage.setItem("token", "dummy-token");
    },

    logout() {
      this.currentUser = null;
      this.isAuthenticated = false;
      localStorage.removeItem("token");
    },
  },
});
