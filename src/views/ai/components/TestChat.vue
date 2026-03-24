<template>
  <div class="flex h-full flex-col gap-4 rounded-2xl bg-base-200/40 p-4 shadow-sm">
    <div class="flex-1 overflow-y-auto pr-1">
      <div class="space-y-4">
        <div
          v-for="message in messages"
          :key="message.id"
          class="chat"
          :class="message.role === 'ai' ? 'chat-start' : 'chat-end'"
        >
          <div class="chat-image avatar">
            <div class="w-10 rounded-full">
              <img
                alt="Avatar"
                :src="
                  message.role === 'ai'
                    ? 'https://img.daisyui.com/images/profile/demo/kenobee@192.webp'
                    : 'https://img.daisyui.com/images/profile/demo/anakeen@192.webp'
                "
              />
            </div>
          </div>
          <div class="chat-header">
            {{ message.role === 'ai' ? 'Miso-AI' : 'You' }}
            <time class="text-xs opacity-50">{{ message.time }}</time>
          </div>
          <div class="chat-bubble prose-message" v-html="renderMessage(message)"></div>
        </div>

        <div v-if="isLoading" class="chat chat-start">
          <div class="chat-image avatar">
            <div class="w-10 rounded-full">
              <img
                alt="Avatar"
                src="https://img.daisyui.com/images/profile/demo/kenobee@192.webp"
              />
            </div>
          </div>
          <div class="chat-header">
            Miso-AI
            <time class="text-xs opacity-50">{{ loadingTime }}</time>
          </div>
          <span class="skeleton skeleton-text">AI is thinking...</span>
        </div>
      </div>
    </div>

    <div class="flex flex-wrap items-center justify-end gap-2">
      <input
        ref="fileInput"
        type="file"
        class="file-input file-input-bordered file-input-sm"
        :disabled="isLoading"
        @change="handleFileChange"
      />
      <button
        class="btn btn-outline btn-sm"
        type="button"
        :disabled="isLoading || !selectedFile"
        @click="uploadFile"
      >
        Upload
      </button>
    </div>

    <form class="flex flex-nowrap items-center justify-end gap-2" @submit.prevent="sendMessage">
      <input
        v-model="draft"
        type="text"
        class="input input-bordered flex-1 min-w-[24rem] shrink-0 text-left"
        placeholder="Type your question"
        :disabled="isLoading"
      />
      <button
        class="btn btn-primary shrink-0"
        type="submit"
        :disabled="isLoading || !draft.trim()"
      >
        Send
      </button>
    </form>
  </div>
</template>

<script setup lang="ts">
import { computed, ref } from "vue";

type ChatRole = "ai" | "user";

type ChatMessage = {
  id: string;
  role: ChatRole;
  text: string;
  time: string;
};

const messages = ref<ChatMessage[]>([
  {
    id: "seed-ai",
    role: "ai",
    text: "Hello Student",
    time: formatTime(new Date()),
  },
]);
const draft = ref("");
const isLoading = ref(false);
const loadingTime = computed(() => formatTime(new Date()));
const selectedFile = ref<File | null>(null);
const fileInput = ref<HTMLInputElement | null>(null);

function formatTime(date: Date) {
  return date.toLocaleTimeString("ko-KR", {
    hour: "2-digit",
    minute: "2-digit",
  });
}

function escapeHtml(text: string) {
  return text
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/\"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function formatInline(text: string) {
  return escapeHtml(text).replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>");
}

function normalizeAiText(text: string) {
  return text
    .replace(/\r\n/g, "\n")
    .replace(/\s+\*\s+/g, "\n* ")
    .replace(/\s+\*\*(?=[^*]+\*\*)/g, "\n\n**");
}

function renderAiText(text: string) {
  const normalized = normalizeAiText(text);
  const lines = normalized.split("\n");
  const html: string[] = [];
  let inList = false;

  for (const rawLine of lines) {
    const line = rawLine.trim();

    if (!line) {
      if (inList) {
        html.push("</ul>");
        inList = false;
      }
      continue;
    }

    if (line.startsWith("* ")) {
      if (!inList) {
        html.push('<ul class="ai-list">');
        inList = true;
      }
      html.push(`<li>${formatInline(line.slice(2).trim())}</li>`);
      continue;
    }

    if (inList) {
      html.push("</ul>");
      inList = false;
    }

    html.push(`<p>${formatInline(line)}</p>`);
  }

  if (inList) {
    html.push("</ul>");
  }

  return html.join("") || `<p>${escapeHtml(text)}</p>`;
}

function renderMessage(message: ChatMessage) {
  if (message.role === "ai") {
    return renderAiText(message.text);
  }

  return `<p>${escapeHtml(message.text).replace(/\n/g, "<br>")}</p>`;
}

async function sendMessage() {
  const text = draft.value.trim();
  if (!text || isLoading.value) {
    return;
  }

  const userMessage: ChatMessage = {
    id: `user-${Date.now()}`,
    role: "user",
    text,
    time: formatTime(new Date()),
  };

  messages.value.push(userMessage);
  draft.value = "";
  isLoading.value = true;
  const API_URL_ASK = "/api/ai/ask";
  try {
    const params = new URLSearchParams();
    params.set("message", String(text));
    const response = await fetch(`${API_URL_ASK}?${params.toString()}`);

    if (!response.ok) {
      throw new Error(`Request failed (${response.status})`);
    }

    const contentType = response.headers.get("content-type") || "";
    let replyText = "";

    if (contentType.includes("application/json")) {
      const data = await response.json();
      replyText = data?.answer ?? data?.message ?? data?.data ?? JSON.stringify(data);
    } else {
      replyText = await response.text();
    }

    messages.value.push({
      id: `ai-${Date.now()}`,
      role: "ai",
      text: replyText || "No response was received.",
      time: formatTime(new Date()),
    });
  } catch (error) {
    const message =
      error instanceof Error ? error.message : "An unknown error occurred.";
    messages.value.push({
      id: `ai-error-${Date.now()}`,
      role: "ai",
      text: `??: ${message}`,
      time: formatTime(new Date()),
    });
  } finally {
    isLoading.value = false;
  }
}

function handleFileChange(event: Event) {
  const target = event.target as HTMLInputElement;
  selectedFile.value = target.files?.[0] ?? null;
}

async function uploadFile() {
  if (!selectedFile.value || isLoading.value) {
    return;
  }

  const API_URL_UPLOAD = "http://localhost:8000/ingest";
  const formData = new FormData();
  formData.append("pdf_file", selectedFile.value);

  isLoading.value = true;

  try {
    const response = await fetch(API_URL_UPLOAD, {
      method: "POST",
      body: formData,
    });

    if (!response.ok) {
      throw new Error(`Upload failed (${response.status})`);
    }

    messages.value.push({
      id: `ai-upload-${Date.now()}`,
      role: "ai",
      text: "File upload complete!",
      time: formatTime(new Date()),
    });
  } catch (error) {
    const message =
      error instanceof Error ? error.message : "An unknown error occurred.";
    messages.value.push({
      id: `ai-upload-error-${Date.now()}`,
      role: "ai",
      text: `Upload error: ${message}`,
      time: formatTime(new Date()),
    });
  } finally {
    isLoading.value = false;
    selectedFile.value = null;
    if (fileInput.value) {
      fileInput.value.value = "";
    }
  }
}
</script>

<style scoped>
.prose-message {
  white-space: normal;
  line-height: 1.5;
}

.prose-message p {
  margin: 0;
}

.prose-message p + p {
  margin-top: 0.5rem;
}

.prose-message .ai-list {
  margin: 0.5rem 0 0;
  padding-left: 1rem;
  list-style: disc;
}

.prose-message .ai-list li + li {
  margin-top: 0.25rem;
}
</style>
