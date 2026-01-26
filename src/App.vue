<script setup lang="ts">
import { computed, type Component } from "vue";
import { useRoute } from "vue-router";
import CommonLayout from "@/layouts/CommonLayout.vue";
import AuthLayout from "@/layouts/AuthLayout.vue";
import ErrorLayout from "@/layouts/ErrorLayout.vue";
const route = useRoute();
const layout = computed(() => {
  const name = route.meta.layout;

  const layouts: Record<string, Component> = {
    CommonLayout,
    AuthLayout,
    ErrorLayout
  };

  return layouts[name as keyof typeof layouts];
});
</script>

<template>
  <component :is="layout">
    <router-view />
  </component>
</template>
