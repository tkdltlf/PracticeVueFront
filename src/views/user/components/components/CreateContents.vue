<template>
  <form @submit.prevent="saveUser">
    <fieldset class="fieldset">
      <legend class="fieldset-legend">User ID</legend>
      <input
        type="text"
        class="input"
        id="userId"
        placeholder="Enter user id"
        v-model="userId"
        :disabled="props.crudMode === 'U'"
        :class="{ 'bg-gray-200 text-gray-500 cursor-not-allowed': props.crudMode === 'U' }"
        required
        pattern="[A-Za-z]+"
        title="Use letters only with no spaces."
      />
    </fieldset>

    <fieldset class="fieldset">
      <legend class="fieldset-legend">User Pasword</legend>
      <input
        type="password"
        class="input"
        id="userPwd"
        placeholder="Enter user password"
        v-model="password"
        required
        title="Use letters only with no spaces."
      />
    </fieldset>

    <fieldset class="fieldset">
      <legend class="fieldset-legend">Name</legend>
      <input
        type="text"
        class="input"
        id="userNm"
        placeholder="Enter name"
        v-model="userNm"
        required
      />
    </fieldset>
    <fieldset class="fieldset">
      <legend class="fieldset-legend">Auth</legend>
      <div class="flex gap-4">
        <label class="flex items-center gap-2">
          <input
            type="radio"
            class="radio"
            :value="1"
            v-model="auth"
          />
          <span>팀장</span>
        </label>

        <label class="flex items-center gap-2">
          <input
            type="radio"
            class="radio"
            :value="2"
            v-model="auth"
          />
          <span>과장</span>
        </label>

        <label class="flex items-center gap-2">
          <input
            type="radio"
            class="radio"
            :value="3"
            v-model="auth"
          />
          <span>대리</span>
        </label>

        <label class="flex items-center gap-2">
          <input
            type="radio"
            class="radio"
            :value="4"
            v-model="auth"
          />
          <span>사원</span>
        </label>
      </div>
    </fieldset>
    <fieldset class="fieldset">
      <legend class="fieldset-legend">Phone</legend>
      <input
        type="tel"
        class="input"
        id="phoneNum"
        placeholder="Enter phone number"
        v-model="phoneNum"
        inputmode="numeric"
        autocomplete="tel"
        required
        pattern="[0-9]+"
        title="Use digits only."
        @input="onPhoneInput"
      />
    </fieldset>
    <div class="text-center">
      <div class="mt-10 flex items-center justify-center gap-x-6">
        <button
          type="submit"
          class="rounded-md bg-indigo-600 px-3.5 py-2.5 text-sm font-semibold text-white shadow-xs hover:bg-indigo-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600"
        >
          Save
        </button>
        <button
          type="button"
          class="text-sm/6 font-semibold text-gray-900"
          @click="emit('cancel')"
        >
          Cancel
        </button>
      </div>
    </div>
  </form>
</template>

<script setup lang="ts">
import { ref, watch } from "vue";

type Emits = {
    (e: "cancel"): void;
    (e: "save", user: { userId: string; userNm: string; auth: number; phoneNum: string; password: string; crudMode: string; }): void;
};

type UserDetail = {
  authCode: number;
  phoneNumber: string;
  usrId: string;
  usrNm: string;
};

type Props = {
  crudMode: string;
  detail?: UserDetail;
};

const props = defineProps<Props>();
const emit = defineEmits<Emits>();

const userId = ref("");
const userNm = ref("");
const auth = ref<number | null>(null);
const phoneNum = ref("");
const password = ref("");

watch(
  () => [props.crudMode, props.detail] as const,
  ([mode, next]) => {
    if (mode === "I") {
      userId.value = "";
      userNm.value = "";
      auth.value = null;
      phoneNum.value = "";
      password.value = "";
      return;
    }

    if (mode === "U" && next) {
      userId.value = next.userId ?? "";
      userNm.value = next.userNm ?? "";
      auth.value = typeof next.auth === "number" ? next.auth : null;
      phoneNum.value = next.phoneNum ?? "";
      password.value = next.password;
    }
  },
  { immediate: true }
);

function saveUser() {
  if (auth.value === null) {
    alert("Select an auth option.");
    return;
  }

    if (!/^[A-Za-z]+$/.test(userId.value)) {
        alert("User ID must be letters only with no spaces.");
        return;
    }

  if (!/^\d+$/.test(phoneNum.value)) {
    alert("Phone number must be digits only.");
    return;
  }

    emit("save", {
        userId: userId.value.trim(),
        userNm: userNm.value.trim(),
        auth: auth.value,
        phoneNum: phoneNum.value.trim(),
        crudMode: props.crudMode,
        password: password.value
    });
}

function onPhoneInput(event: Event) {
  const target = event.target as HTMLInputElement;
  const digitsOnly = target.value.replace(/\D+/g, "");
  if (digitsOnly !== target.value) {
    target.value = digitsOnly;
  }
  phoneNum.value = digitsOnly;
}

</script>

<style>
#userNm, #userId, #userPwd, #phoneNum{
  border-color: black;
  width: 100%;
}

.fieldset {
  margin-top: 10px;
}
</style>
