<script setup lang="ts">
import { useCounterStore } from '@/stores/counter'

const counter = useCounterStore()
</script>

<template>
  <section class="card bg-base-100 shadow-xl">
    <div class="card-body">
      <h2 class="card-title">Home</h2>
      <p class="text-base-content/70">
        This is the home route. Update this view as you build your app.
      </p>

      <div class="mt-4 flex flex-wrap items-center gap-3">
        <span class="badge badge-neutral">Count: {{ counter.count }}</span>
        <span class="badge badge-outline">Doubled: {{ counter.doubled }}</span>
      </div>

      <div class="card-actions justify-end">
        <button class="btn btn-outline" @click="counter.reset">Reset</button>
        <button class="btn btn-primary" @click="counter.increment">Increment</button>
        <RouterLink class="btn btn-ghost" to="/about">Go to About</RouterLink>
      </div>
    </div>
  </section>
</template>
