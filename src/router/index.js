import { createRouter, createWebHistory } from "vue-router";
import Home from "@/views/Home.vue";
import ObatDetail from "@/views/ObatDetail.vue";
import Recommendations from "@/views/Recommendations.vue";
import Search from "@/views/Search.vue";

const routes = [
  {
    path: "/",
    name: "Home",
    component: Home,
  },
  {
    path: "/obat/:id",
    name: "ObatDetail",
    component: ObatDetail,
    props: true,
  },
  {
    path: "/recommendations",
    name: "Recommendations",
    component: Recommendations,
  },
  {
    path: "/search",
    name: "Search",
    component: Search,
  },
];

const router = createRouter({
  history: createWebHistory(),
  routes,
});

export default router;
