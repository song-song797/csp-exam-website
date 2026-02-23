import { createRouter, createWebHashHistory } from 'vue-router'
import HomeView from '../views/HomeView.vue'
import ExamDetailView from '../views/ExamDetailView.vue'

const routes = [
  { path: '/', name: 'home', component: HomeView },
  { path: '/exam/:id', name: 'exam-detail', component: ExamDetailView, props: true }
]

const router = createRouter({
  history: createWebHashHistory(),
  routes
})

export default router
