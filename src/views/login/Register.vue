<template>
    <div class="isolate bg-white px-6 py-24 sm:py-32 lg:px-8">
        <div class="absolute inset-x-0 -top-40 -z-10 transform-gpu overflow-hidden blur-3xl sm:-top-80" aria-hidden="true">
        <div class="relative left-1/2 -z-10 aspect-1155/678 w-144.5 max-w-none -translate-x-1/2 rotate-30 bg-linear-to-tr from-[#ff80b5] to-[#9089fc] opacity-30 sm:left-[calc(50%-40rem)] sm:w-288.75" style="clip-path: polygon(74.1% 44.1%, 100% 61.6%, 97.5% 26.9%, 85.5% 0.1%, 80.7% 2%, 72.5% 32.5%, 60.2% 62.4%, 52.4% 68.1%, 47.5% 58.3%, 45.2% 34.5%, 27.5% 76.7%, 0.1% 64.9%, 17.9% 100%, 27.6% 76.8%, 76.1% 97.7%, 74.1% 44.1%)"></div>
        </div>
        <div class="mx-auto max-w-2xl text-center">
        <h2 class="text-4xl font-semibold tracking-tight text-balance text-gray-900 sm:text-5xl">회원가입</h2>
        <p class="mt-2 text-lg/8 text-gray-600">2026-01-21일자로 테스트 집행중입니다</p>
        </div>
        <form @submit.prevent="onSaveUser" class="mx-auto mt-16 max-w-xl sm:mt-20">
        <div class="grid grid-cols-1 gap-x-8 gap-y-6 sm:grid-cols-2">
            <div class="sm:col-span-2">
            <label for="userId" class="block text-sm/6 font-semibold text-gray-900">User ID</label>
            <div class="mt-2.5">
                <input type="text" class="block w-full rounded-md bg-white px-3.5 py-2 text-base text-gray-900 outline-1 -outline-offset-1 outline-gray-300 placeholder:text-gray-400 focus:outline-2 focus:-outline-offset-2 focus:outline-indigo-600" 
                    required placeholder="User ID" v-model="userId" name="userId" id="userId" 
                    pattern="[A-Za-z][A-Za-z0-9\-]*" minlength="3" maxlength="30" title="Only letters, numbers or dash" />
            </div>
            </div>
            <div class="sm:col-span-2">
            <label for="password" class="block text-sm/6 font-semibold text-gray-900">Password</label>
            <div class="mt-2.5">
                <input type="password" v-model="password" name="password" id="password"
                    class="block w-full rounded-md bg-white px-3.5 py-2 text-base text-gray-900 outline-1 -outline-offset-1 outline-gray-300 placeholder:text-gray-400 focus:outline-2 focus:-outline-offset-2 focus:outline-indigo-600" 
                    required placeholder="Password" minlength="8" 
                    pattern="(?=.*\d)(?=.*[a-z])(?=.*[A-Z]).{8,}" 
                    title="Must be more than 8 characters, including number, lowercase letter, uppercase letter" />
            </div>
            </div>
            <div class="sm:col-span-2">
            <label for="userNm" class="block text-sm/6 font-semibold text-gray-900">Name</label>
            <div class="mt-2.5">
                <input type="text" v-model="userNm" name="userNm" id="userNm" autocomplete="name"
                required placeholder="Name"
                class="block w-full rounded-md bg-white px-3.5 py-2 text-base text-gray-900 outline-1 -outline-offset-1 outline-gray-300 placeholder:text-gray-400 focus:outline-2 focus:-outline-offset-2 focus:outline-indigo-600" />
            </div>
            </div>
            <div class="sm:col-span-2">
            <label for="phoneNum" class="block text-sm/6 font-semibold text-gray-900">Phone number</label>
            <div class="mt-2.5">
                <div class="flex rounded-md bg-white outline-1 -outline-offset-1 outline-gray-300 has-[input:focus-within]:outline-2 has-[input:focus-within]:-outline-offset-2 has-[input:focus-within]:outline-indigo-600">
                <div class="grid shrink-0 grid-cols-1 focus-within:relative">
                    <select id="country" name="country" autocomplete="country" aria-label="Country" class="col-start-1 row-start-1 w-full appearance-none rounded-md py-2 pr-7 pl-3.5 text-base text-gray-500 placeholder:text-gray-400 focus:outline-2 focus:-outline-offset-2 focus:outline-indigo-600 sm:text-sm/6">
                    <option>KR</option>
                    </select>
                    <ChevronDownIcon class="pointer-events-none col-start-1 row-start-1 mr-2 size-5 self-center justify-self-end text-gray-500 sm:size-4" aria-hidden="true" />
                </div>
                <input type="tel" name="phoneNum" id="phoneNum" v-model="phoneNum"
                class="block min-w-0 grow py-1.5 pr-3 pl-1 text-base text-gray-900 placeholder:text-gray-400 focus:outline-none sm:text-sm/6"
                required placeholder="Phone" pattern="[0-9]*" minlength="11" maxlength="11" title="Must be 11 digits" />
                </div>
            </div>
            </div>
            <div class="sm:col-span-2">
                <label for="phone-number" class="block text-sm/6 font-semibold text-black">Auth</label>
                <fieldset class="fieldset   w-64 border p-4 flex gap-12 ">
                    <label class="label" style="width: 80px;">
                    <input type="radio" name="auth" v-model="auth" :value="1" class="radio radio-neutral border-black gap-2" />
                        <p class="block text-sm/6 font-semibold">팀장</p>
                    </label>
                    <label class="label" style="width: 80px;">
                    <input type="radio" name="auth" v-model="auth" :value="2" class="radio radio-neutral border-black gap-2" />
                        <p class="block text-sm/6 font-semibold">과장</p>
                    </label>
                    <label class="label" style="width: 80px;">
                    <input type="radio" name="auth" v-model="auth" :value="3" class="radio radio-neutral border-black gap-2" />
                        <p class="block text-sm/6 font-semibold">대리</p>
                    </label>
                    <label class="label" style="width: 80px;">
                    <input type="radio" name="auth" v-model="auth" :value="4" class="radio radio-neutral border-black gap-2" />
                        <p class="block text-sm/6 font-semibold">사원</p>
                    </label>
                </fieldset>
            </div>
            <div class="flex gap-x-4 sm:col-span-2">
            <div class="flex h-6 items-center">
                <div class="group relative inline-flex w-8 shrink-0 rounded-full bg-gray-200 p-px inset-ring inset-ring-gray-900/5 outline-offset-2 outline-indigo-600 transition-colors duration-200 ease-in-out has-checked:bg-indigo-600 has-focus-visible:outline-2">
                <span class="size-4 rounded-full bg-white shadow-xs ring-1 ring-gray-900/5 transition-transform duration-200 ease-in-out group-has-checked:translate-x-3.5"></span>
                <input type="checkbox" class="absolute inset-0 size-full appearance-none focus:outline-hidden" aria-label="Agree to policies" id="agree-to-policies" name="agree-to-policies" />
                </div>
            </div>
            <label class="text-sm/6 text-gray-600" for="agree-to-policies">
                동의 관련 테스트
                {{ ' ' }}
            </label>
            </div>
        </div>
        <div class="mt-10">
            <button type="submit" class="block w-full rounded-md bg-indigo-600 px-3.5 py-2.5 text-center text-sm font-semibold text-white shadow-xs hover:bg-indigo-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600">제출</button>
        </div>
        </form>
        <RegisterModal
            ref="registerModalRef"
            :title="modalTitle"
            :message="modalMessage"
            :action-label="modalActionLabel"
            @action="onModalAction"
            @close="onModalClose"
        />
    </div>
</template>

<script setup lang="ts">
import { ChevronDownIcon } from '@heroicons/vue/16/solid'
import { ref } from 'vue'
import RegisterModal from '@/views/login/RegisterModal.vue'

const userId = ref("");
const userNm = ref("");
const auth = ref<number | null>(null);
const phoneNum = ref("");
const password = ref("");

async function onSaveUser() {
    const API_URL_VALIDATION = "/auth/validation"
    const params = new URLSearchParams();
    params.set("userId", userId.value);
    try{
        const response = await fetch(API_URL_VALIDATION, {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: params.toString(),
        });
        if (!response.ok) {
            const msg = await response.text(); 
            showIdExistsModal(msg);
            return;
        }
        RegisterProcess();
    }
    catch (err) {
        console.log("error : ",err);
        return;
    }
}

async function RegisterProcess(){
    const API_URL_REGIST = "/auth/register";

    try {
        const params = new URLSearchParams();
        params.set("userId", userId.value);
        params.set("userNm", userNm.value);
        params.set("phoneNum", phoneNum.value.trim());
        params.set("password", password.value);
        params.set("auth", String(auth.value));
        
        const response = await fetch(API_URL_REGIST, {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: params.toString(),
        });

        if (!response.ok) {
            const msg = await response.text(); 
            showIdExistsModal(msg);
            return; 
        }

        showRegisterSuccessModal();
    } catch (err) {
        console.log("error : ",err);
        return;
    }
}

const registerModalRef = ref<InstanceType<typeof RegisterModal> | null>(null)
type ModalActionType = 'register-success' | 'id-exists' | null

const modalTitle = ref('Hello!')
const modalMessage = ref('')
const modalActionLabel = ref('')
const modalActionType = ref<ModalActionType>(null)

function openModal(payload: {
    title: string
    message: string
    actionLabel?: string
    actionType?: ModalActionType
    }) {
    modalTitle.value = payload.title
    modalMessage.value = payload.message
    modalActionLabel.value = payload.actionLabel ?? ''
    modalActionType.value = payload.actionType ?? null
    registerModalRef.value?.show()
}

function showRegisterSuccessModal() {
    openModal({
        title: 'success',
        message: 'account build complete',
        actionLabel: 'Go to login',
        actionType: 'register-success',
    })
}

function showIdExistsModal(payload: string) {
    openModal({
        title: '중복 ID',
        message: payload,
        actionLabel: 'Change ID',
        actionType: 'id-exists',
    })
}

function onModalAction() {
    if (modalActionType.value === 'register-success') {
        window.location.href = '/login'
    }
    if (modalActionType.value === 'id-exists') {
        document.getElementById('userId')?.focus()
    }
}

function onModalClose() {
    modalActionType.value = null
}
</script>