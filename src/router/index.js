import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '../views/HomeView.vue'


const users = () => import('@/views/Users.vue')
const LogIn = () => import('@/views/LogIn.vue')
const board = () => import('@/views/Board.vue')
const boardDetail = () => import('@/views/board/BoardDetail.vue')

const routes = [
  {
    path: '/',
    name: 'home',
    component: HomeView
  },
  {
    path: '/about',
    name: 'about',
    // route level code-splitting
    // this generates a separate chunk (about.[hash].js) for this route
    // which is lazy-loaded when the route is visited.
    component: () => import(/* webpackChunkName: "about" */ '../views/AboutView.vue')
  },
  { 
    path: '/users',
    name: 'users',
    component: users
  },
  { path: '/Login',
    name: 'logIn',
    component: LogIn 

  },
  {
    path: '/board',
    name: 'board',
    component: board,
    props: true
  },
  {
    path: '/boardDetail/:boardId',
    name: 'BoardDetail',
    component: boardDetail,
    props: true
  }
]

const router = createRouter({
  history: createWebHistory(process.env.BASE_URL),
  routes
})

export default router
