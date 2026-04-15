<script setup lang="ts">
import { ref } from 'vue'
import { useRouter } from "vue-router";
import LoginModal from '@/views/login/LoginModal.vue'
import PasswordModal from '@/views/login/PasswordModal.vue'
import { useAuthStore } from '@/stores/auth'

const loginModalRef = ref<InstanceType<typeof LoginModal> | null>(null)
const passwordModalRef = ref<InstanceType<typeof PasswordModal> | null>(null)

function onModal(message: string) {
    modalMessage.value = message;
    loginModalRef.value?.show()
}

const userId = ref("");
const password = ref("");
const modalMessage = ref('')
const router = useRouter();
const authStore = useAuthStore()

async function onLogin(){
    const API_URL_LOGIN = "/auth/login"
    const params = new URLSearchParams();
    params.set("userId", userId.value);
    params.set("password", password.value);

    try {
        const response = await fetch(API_URL_LOGIN, {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: params.toString(),
        });

        if (!response.ok) {
        const msg = await response.text(); 
        onModal(msg);
        return;
        }

        authStore.setAuthenticated(true)
        await router.push({path: '/'})

    } catch (e) {
        onModal(e);
    }
}
</script>
<template>
    <LoginModal ref="loginModalRef" :message="modalMessage" />
    <PasswordModal ref="passwordModalRef" />

    <div class="flex min-h-full flex-1 flex-col justify-center px-6 py-12 lg:px-8">
        <div class="sm:mx-auto sm:w-full sm:max-w-sm">
        <img class="mx-auto h-10 w-auto" src="https://tailwindcss.com/plus-assets/img/logos/mark.svg?color=indigo&shade=600" alt="Your Company" />
        <h2 class="mt-10 text-center text-2xl/9 font-bold tracking-tight text-gray-900">Sign in to your account</h2>
        </div>

        <div class="mt-10 sm:mx-auto sm:w-full sm:max-w-sm">
        <form class="space-y-6" @submit.prevent="onLogin">
            <div>
            <label for="userId" class="block text-sm/6 font-medium text-gray-900">User ID</label>
            <div class="mt-2">
                <input type="text" name="userId" v-model="userId" id="userId" autocomplete="username" 
                pattern="[A-Za-z][A-Za-z0-9\-]*" minlength="3" maxlength="30"
                required="" class="block w-full rounded-md bg-white px-3 py-1.5 text-base text-gray-900 outline-1 -outline-offset-1 outline-gray-300 placeholder:text-gray-400 focus:outline-2 focus:-outline-offset-2 focus:outline-indigo-600 sm:text-sm/6" />
            </div>
            </div>

            <div>
            <div class="flex items-center justify-between">
                <label for="password" class="block text-sm/6 font-medium text-gray-900"
                pattern="(?=.*\d)(?=.*[a-z])(?=.*[A-Z]).{8,}" >Password</label>
                <div class="text-sm">
                <a href="#" class="font-semibold text-indigo-600 hover:text-indigo-500" @click.prevent="passwordModalRef?.show()">비밀번호 초기화</a>
                </div>
            </div>
            <div class="mt-2">
                <input type="password" name="password" v-model="password" id="password" autocomplete="current-password" required="" class="block w-full rounded-md bg-white px-3 py-1.5 text-base text-gray-900 outline-1 -outline-offset-1 outline-gray-300 placeholder:text-gray-400 focus:outline-2 focus:-outline-offset-2 focus:outline-indigo-600 sm:text-sm/6" />
            </div>
            </div>

            <div>
            <button type="submit" class="flex w-full justify-center rounded-md bg-indigo-600 px-3 py-1.5 text-sm/6 font-semibold text-white shadow-xs hover:bg-indigo-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600">로그인</button>
            </div>
        </form>

        <p class="mt-10 text-center text-sm/6 text-gray-500">
            Not a member?
            {{ ' ' }}
            <RouterLink to="/register" class="font-semibold text-indigo-600 hover:text-indigo-500">회원가입</RouterLink>

        </p>
        </div>
    </div>
</template>


