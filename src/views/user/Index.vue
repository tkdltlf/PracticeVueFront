<script setup lang="ts">
import { computed, onMounted, ref } from "vue";
import UserList from "./components/UserList.vue";
import SelectUser from "./components/SelectUser.vue";
import CreateUser from "./components/CreateUser.vue";

type User = {
  authCode: number;
  phoneNumber: string;
  regdt: string;
  useYn: string;
  userSeq: number;
  usrId: string;
  usrNm: string;
};

type UserListResponse = {
  count: number;
  user: User[];
};

const API_URL_SEARCH = "/api/user/list";
const API_URL_SAVE = "/api/user/save";
const API_URL_DETAIL = "/api/user/detail";

const condition = ref("usrId");
const search = ref("");
const users = ref<User[]>([]);
const totalCount = ref(0);
const loading = ref(false);
const error = ref("");
const page = ref(1);
const pageSize = ref(10);
const isCreateOpen = ref(false);
const crudMode = ref("");
const detail = ref<User>();

type CreateUserPayload = {
  userId: string;
  userNm: string;
  auth: number;
  password: stirng;
  phoneNum: string;
  crudMode: string;
};

const hasServerPaging = computed(() => totalCount.value > 0);

const pageCount = computed(() => {
  const base = hasServerPaging.value ? totalCount.value : users.value.length;
  return Math.max(1, Math.ceil(base / pageSize.value));
});

const displayUsers = computed(() => users.value);

const pages = computed(() => {
  return Array.from({ length: pageCount.value }, (_, i) => i + 1);
});
async function fetchUpdateUsers(userId: string) {
  try {
    const params = new URLSearchParams();
    params.set("userId", userId);
    const response = await fetch(`${API_URL_DETAIL}?${params.toString()}`);
    if (!response.ok) {
      throw new Error(`Request failed: ${response.status}`);
    }
    detail.value = (await response.json()) as User;
  } catch (err) {
    error.value = err instanceof Error ? err.message : "Unknown error";
    return;
  }
}

async function fetchUsers() {
  loading.value = true;
  error.value = "";

  try {
    const params = new URLSearchParams();
    if (condition.value) params.set("condition", condition.value);
    if (search.value) params.set("search", search.value);
    params.set("pageNo", String(page.value));

    const response = await fetch(`${API_URL_SEARCH}?${params.toString()}`);
    if (!response.ok) {
      throw new Error(`Request failed: ${response.status}`);
    }

    const data = (await response.json()) as UserListResponse;
    totalCount.value = Number(data.count ?? 0);
    users.value = Array.isArray(data.user) ? data.user : [];
    if (page.value === 1 && users.value.length > 0) {
      pageSize.value = users.value.length;
    }

    if (page.value > pageCount.value) {
      page.value = 1;
    }
  } catch (err) {
    error.value = err instanceof Error ? err.message : "Unknown error";
    totalCount.value = 0;
    users.value = [];
  } finally {
    loading.value = false;
  }
}

async function onSaveUser(payload: CreateUserPayload) {

  try {
    const params = new URLSearchParams();
    params.set("userId", payload.userId);
    params.set("userNm", payload.userNm);
    params.set("phoneNum", payload.phoneNum);
    params.set("password", payload.password);
    params.set("crudMode", payload.crudMode);

    params.set("auth", String(payload.auth));

    console.log("params",params);
    
    const response = await fetch(API_URL_SAVE, {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body: params.toString(),
    });
    if (!response.ok) {
      throw new Error(`Request failed: ${response.status}`);
    }
  } catch (err) {
    error.value = err instanceof Error ? err.message : "Unknown error";
    return;
  }

  isCreateOpen.value = false;
  fetchUsers();
}

function onSearch() {
  page.value = 1;
  fetchUsers();
}

function onCreateModal() {
  crudMode.value = "I";
  isCreateOpen.value = true;
}

function onUpdateModal(userId: string) {
  crudMode.value = "U";
  isCreateOpen.value = true;
  fetchUpdateUsers(userId);
}

function onCloseCreate() {
  isCreateOpen.value = false;
}

function goToPage(nextPage: number) {
  if (nextPage < 1 || nextPage > pageCount.value || nextPage === page.value) return;
  page.value = nextPage;

  fetchUsers();
}

onMounted(() => {
  fetchUsers();
});
</script>

<template>
<div class="flex w-full flex-col">
  <CreateUser :open="isCreateOpen"
    :crud-mode="crudMode"
    :detail="detail"
    @close="onCloseCreate" 
    @save="onSaveUser"
  />
  <div class="card rounded-box bg-base-300 p-4">
    <SelectUser
      v-model:condition="condition"
      v-model:search="search"
      :loading="loading"
      @search="onSearch"
      @create="onCreateModal"
    />
  </div>

  <div class="divider"></div>

  <div class="card rounded-box bg-base-300 p-4 min-h-[560px]">
    <div class="mb-3 text-sm opacity-70">
      Total: {{ totalCount }} / Showing: {{ users.length }}
    </div>
    <UserList :users="displayUsers" :loading="loading" :error="error" @update="onUpdateModal"/>
  </div>

  <div class="mt-4 flex items-center justify-center gap-4">
    <div class="join">
      <button class="join-item btn" :disabled="page === 1" @click="goToPage(page - 1)">Prev</button>
      <button
        v-for="p in pages"
        :key="p"
        class="join-item btn"
        :class="{ 'btn-active': p === page }"
        @click="goToPage(p)"
      >
        {{ p }}
      </button>
      <button class="join-item btn" :disabled="page === pageCount" @click="goToPage(page + 1)">Next</button>
    </div>
  </div>
</div>
</template>
