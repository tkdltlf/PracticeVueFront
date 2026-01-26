<template>
    <dialog id="my_modal_3" ref="dialogRef" class="modal" @close="handleClose">
        <div class="modal-box">
        <form method="dialog">
            <button class="btn btn-sm btn-circle btn-ghost absolute right-2 top-2">X</button>
        </form>
        <h3 class="text-lg font-bold">{{ title }}</h3>
        <p class="py-4">{{ message }}</p>
        <div v-if="actionLabel" class="modal-action">
            <button type="button" class="btn btn-primary" @click="handleActionClick">
            {{ actionLabel }}
            </button>
        </div>
        </div>
    </dialog>
</template>

<script setup lang="ts">
import { ref } from 'vue'

defineProps<{
    title?: string
    message?: string
    actionLabel?: string
}>()

const emit = defineEmits<{
    (e: 'close'): void
    (e: 'action'): void
}>()

const dialogRef = ref<HTMLDialogElement | null>(null)

function show() {
    dialogRef.value?.showModal()
}

function close() {
    dialogRef.value?.close()
}

function handleClose() {
    emit('close')
}

function handleActionClick() {
    emit('action')
    close()
}

defineExpose({ show, close })
</script>
