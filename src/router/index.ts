import { createRouter, createWebHistory } from 'vue-router'
import Dashboard from '@/views/dashboard/Index.vue'
import CatalogView from '@/views/catalog/Index.vue'
import CmsView from '@/views/cms/Index.vue'
import UserView from '@/views/user/Index.vue'

const router = createRouter({
  history: createWebHistory(),
  routes: [
    {
      path: '/',
      name: 'home',
      component: Dashboard,
      meta: { layout: 'CommonLayout' },
    },
    {
      path: '/catalog',
      name: 'catalog',
      component: CatalogView,
      meta: { layout: 'CommonLayout' },
    },
    {
      path: '/cms',
      name: 'cms',
      component: CmsView,
      meta: { layout: 'CommonLayout' },
    },
    {
      path: '/user',
      name: 'user',
      component: UserView,
      meta: { layout: 'UserView' },
    },
  ],
})

export default router
