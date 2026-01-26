<script setup lang="ts">
import { ref } from 'vue'

const dialogRef = ref<HTMLDialogElement | null>(null)

defineProps<{
  message?: string
}>()

function show() {
  dialogRef.value?.showModal()
}

defineExpose({ show })
</script>

<template>
  <dialog id="my_modal_3" ref="dialogRef" class="modal">
    <div class="modal-box">
      <p class="py-4">{{ message }}</p>
      <div class="modal-action">
        <form method="dialog">
          <button class="btn">Close</button>
        </form>
      </div>
    </div>
  </dialog>
</template>