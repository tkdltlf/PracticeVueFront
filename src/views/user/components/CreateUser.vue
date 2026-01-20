<script setup lang="ts">
import { Dialog, DialogPanel, DialogTitle, TransitionChild, TransitionRoot } from '@headlessui/vue'
import { XMarkIcon } from '@heroicons/vue/24/outline'
import CreateContents from "./components/CreateContents.vue";
type UserDetail = {
  authCode: number;
  phoneNumber: string;
  usrId: string;
  usrNm: string;
};

type Props = {
  open: boolean
  crudMode: string
  detail?: UserDetail
}

type Emits = {
  (e: "close"): void
  (e: "save", user: { userId: string; userNm: string; auth: number; phoneNum: string; password: string; crudMode: string;}): void
}

const props = defineProps<Props>()
const emit = defineEmits<Emits>()
</script>

<template>
    <div>
        <TransitionRoot as="template" :show="props.open">
            <Dialog class="relative z-10" @close="emit('close')">
                <TransitionChild as="template" enter="ease-in-out duration-500" enter-from="opacity-0" enter-to="" leave="ease-in-out duration-500" leave-from="" leave-to="opacity-0">
                <div class="fixed inset-0 bg-gray-500/75 transition-opacity"></div>
                </TransitionChild>

                <div class="fixed inset-0 overflow-hidden">
                <div class="absolute inset-0 overflow-hidden">
                    <div class="pointer-events-none fixed inset-y-0 right-0 flex max-w-full pl-10 sm:pl-16">
                    <TransitionChild as="template" enter="transform transition ease-in-out duration-500 sm:duration-700" enter-from="translate-x-full" enter-to="translate-x-0" leave="transform transition ease-in-out duration-500 sm:duration-700" leave-from="translate-x-0" leave-to="translate-x-full">
                        <DialogPanel class="pointer-events-auto relative w-screen max-w-md">
                        <TransitionChild as="template" enter="ease-in-out duration-500" enter-from="opacity-0" enter-to="" leave="ease-in-out duration-500" leave-from="" leave-to="opacity-0">
                            <div class="absolute top-0 left-0 -ml-8 flex pt-4 pr-2 sm:-ml-10 sm:pr-4">
                            <button type="button" class="relative rounded-md text-gray-300 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600" @click="emit('close')">
                                <span class="absolute -inset-2.5"></span>
                                <span class="sr-only">Close panel</span>
                                <XMarkIcon class="size-6" aria-hidden="true" />
                            </button>
                            </div>
                        </TransitionChild>
                        <div class="relative flex h-full flex-col overflow-y-auto bg-white py-6 shadow-xl">
                            <div class="px-4 sm:px-6">
                            <DialogTitle class="text-base font-semibold text-gray-900">User Detail</DialogTitle>
                            </div>
                            <div class="relative mt-6 flex-1 px-4 sm:px-6">
                            <CreateContents
                              :crud-mode="props.crudMode"
                              :detail="props.detail"
                              @cancel="emit('close')"
                              @save="emit('save', $event)"
                            />
                            </div>
                        </div>
                        </DialogPanel>
                    </TransitionChild>
                    </div>
                </div>
                </div>
            </Dialog>
        </TransitionRoot>
    </div>
</template>


