<script setup lang="ts">
import { useMenuStore } from "@/stores/menu";

const menuStore = useMenuStore();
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
        <div class="px-4">Navbar Title</div>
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
