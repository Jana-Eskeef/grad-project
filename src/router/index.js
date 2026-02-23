import { createRouter, createWebHistory } from 'vue-router'
import store from '@/store'
import Login from '../views/Login.vue'
import ForgotPassword from '../views/ForgotPassword.vue'
import Register from '../views/Register.vue'
import Success from '../views/Success.vue'
import Home from '../views/Home.vue'
import Admin from '../views/Admin.vue'
import Projects from '../views/Projects.vue'
import Settings from '../views/Settings.vue'
import MyTeam from '../views/MyTeam.vue'
import Profile from '../views/Profile.vue'
import Accept from '../views/Accept.vue'
import ResetPassword from '../views/ResetPassword.vue'
import OpenTeams from '../views/OpenTeams.vue'

const routes = [
  {
    path: '/',
    redirect: '/login'
  },
  {
    path: '/home',
    name: 'Home',
    component: Home,
    meta: { requiresAuth: true }
  },
  {
    path: '/admin',
    name: 'Admin',
    component: Admin,
    meta: { requiresAuth: true }
  },
  {
    path: '/projects',
    name: 'Projects',
    component: Projects,
    meta: { requiresAuth: true }
  },
  {
    path: '/settings',
    name: 'Settings',
    component: Settings,
    meta: { requiresAuth: true }
  },
  {
    path: '/my-team',
    name: 'MyTeam',
    component: MyTeam,
    meta: { requiresAuth: true }
  },
  {
    path: '/open-teams',
    name: 'OpenTeams',
    component: OpenTeams,
    meta: { requiresAuth: true }
  },
  {
    path: '/accept',
    name: 'Accept',
    component: Accept,
    meta: { requiresAuth: true }
  },
  {
    path: '/profile',
    name: 'Profile',
    component: Profile,
    meta: { requiresAuth: true }
  },
  {
    path: '/login',
    name: 'Login',
    component: Login,
    meta: { requiresGuest: true }
  },
  {
    path: '/forgot-password',
    name: 'ForgotPassword',
    component: ForgotPassword,
    meta: { requiresGuest: true }
  },
  {
    path: '/reset-password/:token?',
    name: 'ResetPassword',
    component: ResetPassword,
    meta: { requiresGuest: true }
  },
  {
    path: '/register',
    name: 'Register',
    component: Register,
    meta: { requiresGuest: true }
  },
  {
    path: '/success',
    name: 'Success',
    component: Success,
    meta: { requiresGuest: true }
  }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

router.beforeEach((to, from, next) => {
  const isAuthenticated = store.getters['auth/isAuthenticated']

  if (to.matched.some(record => record.meta.requiresAuth)) {
    if (!isAuthenticated) {
      next({
        path: '/login',
        query: { redirect: to.fullPath }
      })
    } else {
      next()
    }
  } else if (to.matched.some(record => record.meta.requiresGuest)) {
    if (isAuthenticated) {
      next('/home')
    } else {
      next()
    }
  } else {
    next()
  }
})

export default router

