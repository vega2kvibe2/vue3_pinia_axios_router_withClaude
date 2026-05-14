import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '@/views/HomeView.vue'

const routes = [
  {
    path: '/',
    name: 'home',
    component: HomeView
  },
  {
    path: '/about',
    name: 'about',
    component: () => import('../views/AboutView.vue')
  },
  {
    path: '/posts/new',
    name: 'post-new',
    component: () => import('../views/PostNew.vue')
  },
  {
    path: '/posts',
    name: 'posts',
    component: () => import('../views/PostList.vue'),
    children: [
      {
        path: ':id',
        name: 'post',
        component: () => import('../views/PostDetail.vue')
      }
    ]
  }
]

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes,
})

export default router
