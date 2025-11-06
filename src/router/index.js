import { createRouter, createWebHistory } from 'vue-router'

import LayoutView from '../views/LayoutView.vue'
import ContactView from '../views/ContactView.vue'
import LoginView from '../views/LoginView.vue'
import RegisterView from '../views/RegisterView.vue'
import YouView from '../views/YouView.vue'

const routes = [
    {
        path: '/login',
        component: LoginView,
    },
    {
        path: '/register',
        component: RegisterView,
    },
    {
        path: '/',
        component: LayoutView,
        children: [
            {
                path: '/contact',
                component: ContactView,
            },
            {
                path: '/user',
                component: YouView,
            }
        ]
    },
]

const router = createRouter({
    history: createWebHistory(),
    routes,
    // 统一路由跳转时的滚动行为
    scrollBehavior() {
        return { top: 0 }
    }
})

export default router
