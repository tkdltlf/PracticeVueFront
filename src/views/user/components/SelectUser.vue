<script setup lang="ts">

type Props = {
  condition: string;
  search: string;
  loading?: boolean;
};

type Emits = {
  (e: "update:condition", value: string): void;
  (e: "update:search", value: string): void;
  (e: "search"): void;
  (e: "create"): void;
};

const props = defineProps<Props>();
const emit = defineEmits<Emits>();
</script>

<template>
  <div class="flex w-full flex-wrap items-center gap-3">
    <select
      class="select select-bordered"
      :value="props.condition"
      @change="emit('update:condition', ($event.target as HTMLSelectElement).value)"
    >
      <option value="usrId">User ID</option>
      <option value="usrNm">Name</option>
    </select>

    <label class="input input-bordered flex items-center gap-2">
      <svg class="h-[1em] opacity-50" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24">
        <g stroke-linejoin="round" stroke-linecap="round" stroke-width="2.5" fill="none" stroke="currentColor">
          <circle cx="11" cy="11" r="8"></circle>
          <path d="m21 21-4.3-4.3"></path>
        </g>
      </svg>
      <input
        type="search"
        class="grow"
        placeholder="Search"
        :value="props.search"
        @input="emit('update:search', ($event.target as HTMLInputElement).value)"
        @keyup.enter="emit('search')"
      />
    </label>

    <button class="btn btn-primary" :disabled="props.loading" @click="emit('search')">
      Search
    </button> 

    <div class="ml-auto">
      <button
        class="btn btn-primary"
        @click="emit('create')"
        @keyup.enter="emit('create')"
      >
        Create
      </button>
    </div>
  </div>
</template>
