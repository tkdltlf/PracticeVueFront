<script setup lang="ts">

</script>

<template>
  <div class="grid w-full gap-4 lg:grid-cols-3">
    <section class="card rounded-box bg-base-300 p-4 lg:col-span-2">
      <div class="flex min-h-[600px] flex-col gap-4">
        <div class="grid h-60 grid-cols-2 gap-4">
          <div class="card rounded-box bg-base-200 grid place-items-center">content</div>
          <div class="card rounded-box bg-base-200 grid place-items-center">content</div>
        </div>
        <div class="grid h-60 grid-cols-2 gap-4">
          <div class="card rounded-box bg-base-200 grid place-items-center">content</div>
          <div class="card rounded-box bg-base-200 grid place-items-center">content</div>
        </div>
        <div class="grid h-60 grid-cols-2 gap-4">
          <div class="card rounded-box bg-base-200 grid place-items-center">content</div>
          <div class="card rounded-box bg-base-200 grid place-items-center">content</div>
        </div>
      </div>
    </section>
    <aside class="card rounded-box bg-base-300 p-4">
      <div class="grid min-h-[520px] place-items-center">content</div>
    </aside>
  </div>
</template>
