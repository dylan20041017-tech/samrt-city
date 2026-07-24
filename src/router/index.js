import { createRouter, createWebHistory } from "vue-router";
const list = [
  {
    name: "地球自转",
    path: "rotate",
  },
  {
    name: "控制台",
    path: "plot",
  },
  {
    name: "城市建筑",
    path: "city",
  },
  {
    name: "航线图",
    path: "fly",
  },
  {
    name: "查询",
    path: "search",
  },
  {
    name: "桥梁",
    path: "bridge",
  },
];

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    ...list.map((item) => ({
      path: `/${item.path}`,
      name: item.name,
      component: () => import(`@/views/${item.path}.vue`),
    })),
    {
      name: "测量",
      path: "/measure/:type",
      component: () => import(`@/views/measure.vue`),
    },
  ],
});

export default router;