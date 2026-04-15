<script setup lang="ts">
import { useMenuStore } from "@/stores/menu";
import { Disclosure, DisclosureButton, DisclosurePanel, Menu, MenuButton, MenuItem, MenuItems } from '@headlessui/vue'
import { Bars3Icon, BellIcon, XMarkIcon } from '@heroicons/vue/24/outline'
import { useRouter } from 'vue-router'
import { useAuthStore } from '@/stores/auth'

const menuStore = useMenuStore();
const authStore = useAuthStore()
const user = {
    name: 'Tom Cook',
    email: 'tom@example.com',
    imageUrl:
    'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-1.2.1&ixid=eyJhcHBfaWQiOjEyMDd9&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80',
}

const userNavigation = [
    { name: 'Settings', href: '#' },
    { name: 'Sign out', action: 'logout' },
]

const router = useRouter()

async function onLogout() {
  try {
    await fetch('/auth/logout', { method: 'POST' })
  } finally {
    authStore.clearAuth()
  }
  await router.push({ path: '/login' })
}
</script>
<template>
    <div class="drawer drawer-open">
    <input id="my-drawer-4" type="checkbox" class="drawer-toggle" />
    <div class="drawer-content flex min-h-screen flex-col">
        <!-- Navbar -->
        <nav class="navbar w-full bg-base-300">
            <label for="my-drawer-4" aria-label="open sidebar" class="btn btn-square btn-ghost">
                <!-- Sidebar toggle icon -->
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" stroke-linejoin="round" stroke-linecap="round" stroke-width="2" fill="none" stroke="currentColor" class="my-1.5 inline-block size-4"><path d="M4 4m0 2a2 2 0 0 1 2 -2h12a2 2 0 0 1 2 2v12a2 2 0 0 1 -2 2h-12a2 2 0 0 1 -2 -2z"></path><path d="M9 4v16"></path><path d="M14 10l2 2l-2 2"></path></svg>
            </label>
            <Menu as="div" class="relative ml-auto" style="margin-right: 10px">
                <MenuButton class="relative flex max-w-xs items-center rounded-full focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-500">
                    <span class="absolute -inset-1.5"></span>
                    <span class="sr-only">Open user menu</span>
                    <img class="size-8 rounded-full outline -outline-offset-1 outline-white/10" :src="'https://img.daisyui.com/images/profile/demo/gordon@192.webp'" alt="" />
                </MenuButton>
                <transition enter-active-class="transition ease-out duration-100" enter-from-class="transform opacity-0 scale-95" enter-to-class="transform scale-100" leave-active-class="transition ease-in duration-75" leave-from-class="transform scale-100" leave-to-class="transform opacity-0 scale-95">
                    <MenuItems MenuItems class="absolute right-0 z-10 top-full mt-2 w-48 origin-top-right rounded-md bg-white py-1 shadow-lg outline-1 outline-black/5">
                        <MenuItem v-for="item in userNavigation" :key="item.name" v-slot="{ active }">
                            <button v-if="item.action === 'logout'" type="button" @click="onLogout" :class="[active ? 'bg-gray-100 outline-hidden' : '', 'block w-full text-left px-4 py-2 text-sm text-gray-700']">{{ item.name }}</button>
                            <a v-else :href="item.href" :class="[active ? 'bg-gray-100 outline-hidden' : '', 'block px-4 py-2 text-sm text-gray-700']">{{ item.name }}</a>
                        </MenuItem>
                    </MenuItems>
                </transition>
            </Menu>
        </nav>
        <!-- Page content here -->
        <main class="flex-1 min-h-0 overflow-hidden p-4">
        <slot />
        </main>
    </div>

    <div class="drawer-side is-drawer-close:overflow-visible is-drawer-close:translate-x-0 is-drawer-open:translate-x-0">
        <label for="my-drawer-4" aria-label="close sidebar" class="drawer-overlay"></label>
        <div class="flex min-h-full flex-col items-start bg-base-200 is-drawer-close:w-14 is-drawer-open:w-64">
        <!-- Sidebar content here -->
        <ul class="menu w-full g row">
            <li v-for="item in menuStore.items" :key="item.url">
            <RouterLink
                :to="item.url"
                class="flex w-full items-center gap-3 is-drawer-close:justify-center is-drawer-close:gap-0 is-drawer-close:px-0 is-drawer-close:tooltip is-drawer-close:tooltip-right"
                :data-tip="item.name"
            >
                <span class="inline-flex size-8 items-center justify-center rounded-md bg-base-300 is-drawer-close:mx-auto">
                <img :src="item.iconUrl" :alt="item.name" class="size-4" />
                </span>
                <span class="is-drawer-close:hidden">{{ item.name }}</span>
            </RouterLink>
            </li>
        </ul>
        </div>
    </div>
    </div>
</template>
