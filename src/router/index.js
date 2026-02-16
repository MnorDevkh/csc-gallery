import { createRouter, createWebHistory } from 'vue-router'
import { useAuthStore } from '../store/auth'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'Home',
      component: () => import('../views/Home.vue'),
      meta: { requiresAuth: false },
    },
    {
      path: '/image/:id',
      name: 'ImageDetail',
      component: () => import('../views/ImageDetail.vue'),
      meta: { requiresAuth: false },
    },
    {
      path: '/category/:slug',
      name: 'Category',
      component: () => import('../views/Category.vue'),
      meta: { requiresAuth: false },
    },
    {
      path: '/search',
      name: 'Search',
      component: () => import('../views/Search.vue'),
      meta: { requiresAuth: false },
    },
    {
      path: '/login',
      name: 'Login',
      component: () => import('../views/Login.vue'),
      meta: { requiresAuth: false },
    },
    {
      path: '/admin',
      name: 'AdminDashboard',
      component: () => import('../views/AdminDashboard.vue'),
      meta: { requiresAuth: true },
    },
    {
      path: '/admin/upload',
      name: 'AdminUpload',
      component: () => import('../views/AdminUpload.vue'),
      meta: { requiresAuth: true },
    },
    {
      path: '/admin/images',
      name: 'AdminImages',
      component: () => import('../views/AdminImages.vue'),
      meta: { requiresAuth: true },
    },
    {
      path: '/admin/images/:id/edit',
      name: 'AdminImageEdit',
      component: () => import('../views/AdminImageEdit.vue'),
      meta: { requiresAuth: true },
    },
    {
      path: '/:pathMatch(.*)*',
      name: 'NotFound',
      component: () => import('../views/NotFound.vue'),
      meta: { requiresAuth: false },
    },
  ],
})

router.beforeEach((to, _from, next) => {
  const authStore = useAuthStore()
  const requiresAuth = to.matched.some((record) => record.meta.requiresAuth)
  if (requiresAuth && !authStore.isAuthenticated) {
    next({ name: 'Login', query: { redirect: to.fullPath } })
  } else {
    next()
  }
})

export default router
