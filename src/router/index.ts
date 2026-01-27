import { createRouter, createWebHistory } from 'vue-router'
import Dashboard from '@/views/dashboard/Index.vue'
import CatalogView from '@/views/catalog/Index.vue'
import CmsView from '@/views/cms/Index.vue'
import UserView from '@/views/user/Index.vue'
import Login from '@/views/login/Login.vue'
import Register from '@/views/login/Register.vue'
import NotFound from "@/views/error/404Error.vue"

const router = createRouter({
  history: createWebHistory(),
  routes: [
    {
      path: "/login",
      name: 'login',
      component: Login,
      meta: {layout: 'AuthLayout', public: true}
    },
    {
      path: '/register',
      name: 'register',
      component: Register,
      meta: {layout: 'AuthLayout', public: true}
    },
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
      meta: { layout: 'CommonLayout' },
    },
    {
      path: "/:pathMatch(.*)*",
      name: "NotFound",
      component: NotFound,
      meta: { layout: 'ErrorLayout', public: true }
    }
  ],
})

/**
 * httpOnly시 백단에 주기적으로 인증된 사용자인지 확인하기위한 API
async function isAuthenticated() {
  try {
  
    const response = await fetch('/auth/me', { method: 'POST' });
    return response.ok
  } catch {
    return false
  }
}
*/
function getCookie(name: string): string | null {
  const pair = document.cookie
    .split('; ')
    .find((row) => row.startsWith(name + '='));
  return pair ? decodeURIComponent(pair.split('=').slice(1).join('=')) : null;
}

async function isAuthenticated() {
  const token = getCookie('access_token');
  return !!token;
}


router.beforeEach(async (to) =>{
  const authed = await isAuthenticated()
  if (to.meta.public) {
    if (authed && (to.name === "login" || to.name === "register")) {
      return { name: "home" };
    }
    return true;
  }

  if(!authed) return { name: "login"};
  
  return true;
})
export default router
