import { createRouter, createWebHashHistory } from "vue-router";
// 引入模块路由

const routes = [
  {
    path: "/",
    component: () => import("@/components/singleComponent/AppSkeleton.vue"),
    redirect: { name: "OperationCenter" },
    children: [
      {
        path: "OperationCenter",
        name: "OperationCenter",
        meta: { activeMenuIndex: "OperationCenter"},
        component: () => import("@/views/business/OperationCenter/OperationCenter.vue"),
      },
      {
        path: "MobileWork",
        name: "MobileWork",
        meta: { activeMenuIndex: "MobileWork"},
        component: () => import("@/views/business/MobileWork/MobileWork.vue"),
      },
      {
        path: "EnergyAnalysis",
        name: "EnergyAnalysis",
        meta: { activeMenuIndex: "EnergyAnalysis"},
        component: () => import("@/views/business/EnergyAnalysis/EnergyAnalysis.vue"),
      },

    ],
  },

];
export const router = createRouter({
    history: createWebHashHistory(),
    routes: routes
});
