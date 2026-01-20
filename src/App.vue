<script setup lang="ts">
import { computed, type Component } from "vue";
import { useRoute } from "vue-router";
import CommonLayout from "@/layouts/CommonLayout.vue";

const route = useRoute();
const layout = computed(() => {
  const name = route.meta.layout;

  const layouts: Record<string, Component> = {
    CommonLayout,
  };

  return layouts[name as keyof typeof layouts] ?? CommonLayout;
});
</script>

<template>
  <component :is="layout">
    <router-view />
  </component>
</template>
