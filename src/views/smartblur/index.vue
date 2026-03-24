<template>
  <section class="mx-auto flex w-full max-w-6xl flex-col gap-6 p-4 md:p-6">
    <div class="rounded-2xl border border-base-300 bg-base-100 p-4 shadow-sm md:p-6">
      <h1 class="text-xl font-semibold">Smart Blur</h1>
      <p class="mt-2 text-sm text-base-content/70">
        Run image blur preview through Python API(8888) endpoint <code>/previewResult</code>.
      </p>
      <p class="mt-1 text-xs text-base-content/60">Current API path: {{ apiBase }}/previewResult</p>
    </div>

    <div class="grid gap-6 lg:grid-cols-2">
      <div class="rounded-2xl border border-base-300 bg-base-100 p-4 shadow-sm md:p-5">
        <h2 class="text-lg font-medium">1) Input image and blur areas</h2>

        <div class="mt-4 flex flex-wrap items-end gap-3">
          <label class="form-control w-full max-w-sm">
            <span class="label-text mb-1">Image file</span>
            <input
              type="file"
              accept=".png,.jpg,.jpeg"
              class="file-input file-input-bordered w-full"
              :disabled="isLoading || isBatchRunning"
              @change="onFileChange"
            />
          </label>

          <label class="form-control w-40">
            <span class="label-text mb-1">Output format</span>
            <select v-model="saveExt" class="select select-bordered" :disabled="isLoading || isBatchRunning">
              <option value=".png">.png</option>
              <option value=".jpg">.jpg</option>
            </select>
          </label>
        </div>

        <p class="mt-3 text-xs text-base-content/60">
          Drag over the image to add a blur area.
        </p>

        <div class="mt-4 min-h-56 rounded-xl border border-dashed border-base-300 p-2">
          <div
            v-if="previewUrl"
            ref="stageRef"
            class="relative inline-block max-w-full cursor-crosshair select-none overflow-hidden rounded-lg"
            @mousedown="startDraft"
            @mousemove="updateDraft"
            @mouseup="finishDraft"
            @mouseleave="finishDraft"
          >
            <img
              ref="previewImageRef"
              :src="previewUrl"
              alt="Preview"
              class="block max-h-[420px] max-w-full"
              @load="onImageLoad"
              draggable="false"
            />

            <div
              v-for="area in blurAreas"
              :key="area.id"
              class="pointer-events-none absolute border-2 border-warning bg-warning/20"
              :style="{
                left: `${area.draw.x}px`,
                top: `${area.draw.y}px`,
                width: `${area.draw.w}px`,
                height: `${area.draw.h}px`,
              }"
            ></div>

            <div
              v-if="draftRect"
              class="pointer-events-none absolute border-2 border-primary bg-primary/20"
              :style="{
                left: `${draftRect.x}px`,
                top: `${draftRect.y}px`,
                width: `${draftRect.w}px`,
                height: `${draftRect.h}px`,
              }"
            ></div>
          </div>

          <div v-else class="flex h-56 items-center justify-center text-sm text-base-content/60">
            Select a PNG/JPG image.
          </div>
        </div>

        <div class="mt-4 flex flex-wrap gap-2">
          <button
            class="btn btn-primary"
            :disabled="!selectedFile || isLoading || isBatchRunning || blurAreas.length === 0"
            @click="runPreview"
          >
            {{ isLoading ? "Processing..." : "Run Blur Preview" }}
          </button>
          <button
            class="btn btn-outline"
            :disabled="isLoading || isBatchRunning || blurAreas.length === 0"
            @click="clearAreas"
          >
            Clear Areas
          </button>
        </div>

        <p v-if="errorMessage" class="mt-3 text-sm text-error">{{ errorMessage }}</p>
      </div>

      <div class="rounded-2xl border border-base-300 bg-base-100 p-4 shadow-sm md:p-5">
        <h2 class="text-lg font-medium">2) Result</h2>

        <div class="mt-4 min-h-56 rounded-xl border border-dashed border-base-300 p-2">
          <div v-if="resultImageUrl" class="flex flex-col gap-3">
            <img :src="resultImageUrl" alt="Blur Result" class="mx-auto max-h-[420px] rounded-md" />
            <a :href="resultImageUrl" download="smartblur-result" class="btn btn-sm btn-outline w-fit">
              Download Result
            </a>
          </div>
          <div v-else class="flex h-56 items-center justify-center text-sm text-base-content/60">
            No result yet.
          </div>
        </div>

        <div v-if="apiResponseText" class="mt-4">
          <h3 class="text-sm font-medium">API Response (JSON)</h3>
          <pre class="mt-2 max-h-56 overflow-auto rounded-lg bg-base-200 p-3 text-xs">{{
            apiResponseText
          }}</pre>
        </div>
      </div>
    </div>

    <div class="rounded-2xl border border-base-300 bg-base-100 p-4 shadow-sm md:p-5">
      <h2 class="text-lg font-medium">3) Batch de-identification (same labels for all images)</h2>
      <p class="mt-2 text-sm text-base-content/70">
        Draw blur areas once on the sample image, then apply the same areas to every image in a folder.
      </p>

      <div class="mt-4 flex flex-wrap items-end gap-3">
        <label class="form-control w-full max-w-xl">
          <span class="label-text mb-1">Image folder</span>
          <input
            type="file"
            class="file-input file-input-bordered w-full"
            webkitdirectory
            directory
            multiple
            :disabled="isLoading || isBatchRunning"
            @change="onBatchFolderChange"
          />
        </label>

        <button
          class="btn btn-primary"
          :disabled="isLoading || isBatchRunning || blurAreas.length === 0 || batchFiles.length === 0"
          @click="startBatchProcess"
        >
          {{ isBatchRunning ? "Uploading/Processing..." : "Start Batch Process" }}
        </button>
        <button
          class="btn btn-outline"
          :disabled="!batchTaskNo || isBatchRunning || isDownloadingResults"
          @click="downloadBatchResults"
        >
          {{ isDownloadingResults ? "Downloading..." : "Download Batch Results" }}
        </button>
      </div>

      <div class="mt-4 grid gap-2 text-sm">
        <p>Labels: {{ blurAreas.length }}</p>
        <p>Selected files: {{ batchFiles.length }}</p>
        <p v-if="batchSourceExt">Input extension: {{ batchSourceExt }}</p>
        <p v-if="batchPlannedChunks > 0">Planned chunks: {{ batchPlannedChunks }}</p>
        <p v-if="batchTaskNo">Task No: {{ batchTaskNo }}</p>
        <p v-if="batchUploadStatus">{{ batchUploadStatus }}</p>
        <p v-if="batchProgressStatus">{{ batchProgressStatus }}</p>
        <p v-if="batchResultSummary" class="text-success">{{ batchResultSummary }}</p>
        <p v-if="batchDownloadStatus">{{ batchDownloadStatus }}</p>
        <p v-if="batchError" class="text-error">{{ batchError }}</p>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { onBeforeUnmount, ref } from "vue";

type DrawRect = {
  x: number;
  y: number;
  w: number;
  h: number;
};

type BlurArea = {
  id: string;
  draw: DrawRect;
  pX: number;
  pY: number;
  pW: number;
  pH: number;
};

const apiBase = "/pyapi";
const isLoading = ref(false);
const selectedFile = ref<File | null>(null);
const saveExt = ref<".png" | ".jpg">(".png");
const previewUrl = ref("");
const resultImageUrl = ref("");
const errorMessage = ref("");
const apiResponseText = ref("");

const isBatchRunning = ref(false);
const batchFiles = ref<File[]>([]);
const batchSourceExt = ref("");
const batchPlannedChunks = ref(0);
const batchTaskNo = ref<number | null>(null);
const batchUploadStatus = ref("");
const batchProgressStatus = ref("");
const batchResultSummary = ref("");
const batchDownloadStatus = ref("");
const batchError = ref("");
const batchPolling = ref(false);
const isDownloadingResults = ref(false);

const MAX_CHUNK_BASE64_BYTES = 35 * 1024 * 1024;
const POLL_INTERVAL_MS = 3000;
const MAX_POLL_ATTEMPTS = 1200;

const stageRef = ref<HTMLElement | null>(null);
const previewImageRef = ref<HTMLImageElement | null>(null);

const blurAreas = ref<BlurArea[]>([]);
const draftRect = ref<DrawRect | null>(null);
const dragStart = ref<{ x: number; y: number } | null>(null);
const naturalSize = ref<{ w: number; h: number }>({ w: 0, h: 0 });

function cleanupObjectUrl(url: string) {
  if (url && url.startsWith("blob:")) {
    URL.revokeObjectURL(url);
  }
}

onBeforeUnmount(() => {
  batchPolling.value = false;
  cleanupObjectUrl(previewUrl.value);
  cleanupObjectUrl(resultImageUrl.value);
});

function resetResult() {
  errorMessage.value = "";
  apiResponseText.value = "";
  cleanupObjectUrl(resultImageUrl.value);
  resultImageUrl.value = "";
}

function onFileChange(event: Event) {
  const target = event.target as HTMLInputElement;
  const file = target.files?.[0] ?? null;
  selectedFile.value = file;
  blurAreas.value = [];
  draftRect.value = null;
  dragStart.value = null;
  resetResult();

  cleanupObjectUrl(previewUrl.value);
  previewUrl.value = "";

  if (!file) {
    return;
  }

  const extension = getFileExtension(file.name);
  if (![".png", ".jpg", ".jpeg"].includes(extension)) {
    selectedFile.value = null;
    errorMessage.value = "Only PNG/JPG files are supported.";
    target.value = "";
    return;
  }

  previewUrl.value = URL.createObjectURL(file);
}

function onImageLoad() {
  const image = previewImageRef.value;
  if (!image) {
    return;
  }
  naturalSize.value = {
    w: image.naturalWidth,
    h: image.naturalHeight,
  };
}

function getStagePoint(event: MouseEvent) {
  const stage = stageRef.value;
  if (!stage) {
    return null;
  }
  const rect = stage.getBoundingClientRect();
  const x = clamp(event.clientX - rect.left, 0, rect.width);
  const y = clamp(event.clientY - rect.top, 0, rect.height);
  return { x, y, width: rect.width, height: rect.height };
}

function startDraft(event: MouseEvent) {
  if (!previewUrl.value || event.button !== 0) {
    return;
  }
  const point = getStagePoint(event);
  if (!point) {
    return;
  }
  dragStart.value = { x: point.x, y: point.y };
  draftRect.value = { x: point.x, y: point.y, w: 0, h: 0 };
}

function updateDraft(event: MouseEvent) {
  if (!dragStart.value) {
    return;
  }
  const point = getStagePoint(event);
  if (!point) {
    return;
  }

  const x = Math.min(dragStart.value.x, point.x);
  const y = Math.min(dragStart.value.y, point.y);
  const w = Math.abs(point.x - dragStart.value.x);
  const h = Math.abs(point.y - dragStart.value.y);
  draftRect.value = { x, y, w, h };
}

function finishDraft(event?: MouseEvent) {
  if (!dragStart.value || !draftRect.value) {
    dragStart.value = null;
    draftRect.value = null;
    return;
  }

  if (event) {
    updateDraft(event);
  }

  const rect = draftRect.value;
  const stage = stageRef.value?.getBoundingClientRect();
  if (!stage) {
    dragStart.value = null;
    draftRect.value = null;
    return;
  }

  if (rect.w >= 4 && rect.h >= 4) {
    blurAreas.value.push({
      id: `${Date.now()}-${Math.random()}`,
      draw: rect,
      pX: round((rect.x / stage.width) * 100),
      pY: round((rect.y / stage.height) * 100),
      pW: round((rect.w / stage.width) * 100),
      pH: round((rect.h / stage.height) * 100),
    });
  }

  dragStart.value = null;
  draftRect.value = null;
}

function clearAreas() {
  blurAreas.value = [];
}

async function runPreview() {
  if (!selectedFile.value || blurAreas.value.length === 0 || isLoading.value) {
    return;
  }

  isLoading.value = true;
  errorMessage.value = "";
  apiResponseText.value = "";
  cleanupObjectUrl(resultImageUrl.value);
  resultImageUrl.value = "";

  try {
    const file = selectedFile.value;
    const fileExt = normalizeExtension(getFileExtension(file.name));
    const fileName = buildApiSafeFileName(file.name);
    const fileContent = await toBase64(file);

    const payload = {
      fileName,
      fileExt,
      saveExt: saveExt.value,
      labelList: blurAreas.value.map((area, index) => ({
        classCode: "0",
        labelId: `#${index + 1}`,
        pX: area.pX,
        pY: area.pY,
        pW: area.pW,
        pH: area.pH,
        tW: naturalSize.value.w,
        tH: naturalSize.value.h,
      })),
      fileContent,
    };

    const response = await fetch(`${apiBase}/previewResult`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(payload),
    });

    const text = await response.text();
    apiResponseText.value = text;

    let data: any;
    try {
      data = JSON.parse(text);
    } catch {
      throw new Error("API response is not valid JSON.");
    }

    if (!response.ok || data?.code !== 1) {
      throw new Error(data?.msg || `Request failed (${response.status})`);
    }

    if (!data.convertedContent) {
      throw new Error("No converted image content in response.");
    }

    const mime = saveExt.value === ".png" ? "image/png" : "image/jpeg";
    resultImageUrl.value = `data:${mime};base64,${data.convertedContent}`;
  } catch (error) {
    errorMessage.value =
      error instanceof Error ? error.message : "An unknown error occurred.";
  } finally {
    isLoading.value = false;
  }
}

function onBatchFolderChange(event: Event) {
  const target = event.target as HTMLInputElement;
  const selected = Array.from(target.files ?? []);

  batchError.value = "";
  batchTaskNo.value = null;
  batchUploadStatus.value = "";
  batchProgressStatus.value = "";
  batchResultSummary.value = "";
  batchDownloadStatus.value = "";

  const images = selected
    .filter((file) => isSupportedImageFile(file))
    .sort((a, b) => getRelativePath(a).localeCompare(getRelativePath(b)));

  batchFiles.value = images;

  if (images.length === 0) {
    batchSourceExt.value = "";
    batchPlannedChunks.value = 0;
    return;
  }

  const firstExt = normalizeExtension(getFileExtension(images[0].name));
  const mixedExt = images.some(
    (file) => normalizeExtension(getFileExtension(file.name)) !== firstExt
  );

  batchSourceExt.value = firstExt;

  if (mixedExt) {
    batchPlannedChunks.value = 0;
    batchError.value =
      "All files in one batch must use the same extension (.png or .jpg/.jpeg).";
    return;
  }

  try {
    batchPlannedChunks.value = buildFileChunks(
      images,
      MAX_CHUNK_BASE64_BYTES
    ).length;
  } catch (error) {
    batchPlannedChunks.value = 0;
    batchError.value =
      error instanceof Error ? error.message : "Failed to split files into chunks.";
  }
}

async function startBatchProcess() {
  if (isBatchRunning.value || isLoading.value) {
    return;
  }
  if (blurAreas.value.length === 0) {
    batchError.value = "Draw at least one blur area first.";
    return;
  }
  if (batchFiles.value.length === 0) {
    batchError.value = "Select a folder with image files first.";
    return;
  }

  batchError.value = "";
  batchResultSummary.value = "";
  batchDownloadStatus.value = "";
  batchProgressStatus.value = "";
  batchUploadStatus.value = "";

  const fileExt = normalizeExtension(getFileExtension(batchFiles.value[0].name));
  if (!fileExt) {
    batchError.value = "Could not detect input extension.";
    return;
  }

  if (
    batchFiles.value.some(
      (file) => normalizeExtension(getFileExtension(file.name)) !== fileExt
    )
  ) {
    batchError.value =
      "All files in one batch must use the same extension (.png or .jpg/.jpeg).";
    return;
  }

  let chunks: File[][] = [];
  try {
    chunks = buildFileChunks(batchFiles.value, MAX_CHUNK_BASE64_BYTES);
  } catch (error) {
    batchError.value =
      error instanceof Error ? error.message : "Failed to split files into chunks.";
    return;
  }

  if (chunks.length === 0) {
    batchError.value = "No valid chunks to upload.";
    return;
  }

  const taskNo = Date.now();
  batchTaskNo.value = taskNo;
  isBatchRunning.value = true;

  try {
    const labelList = buildBlurLabelList();
    let uploadedFiles = 0;
    const totalFiles = batchFiles.value.length;

    for (let chunkIndex = 0; chunkIndex < chunks.length; chunkIndex += 1) {
      const chunk = chunks[chunkIndex];
      const fileList: Array<{ fileName: string; fileContent: string }> = [];

      for (let i = 0; i < chunk.length; i += 1) {
        const file = chunk[i];
        const globalIndex = uploadedFiles + i + 1;
        const fileContent = await toBase64(file);
        fileList.push({
          fileName: buildBatchApiFileName(file, globalIndex),
          fileContent,
        });
      }

      const payload = {
        totalSeq: chunks.length,
        currentSeq: chunkIndex + 1,
        taskNo,
        fileList,
        labelList,
        saveExt: saveExt.value,
        fileExt,
        binFlag: "0",
        binExt: "",
      };

      const data = await fetchApiJson(
        `${apiBase}/dataProcessing/${taskNo}`,
        "POST",
        payload
      );
      if (Number(data?.code) !== 1) {
        throw new Error(data?.msg || "Python API rejected this chunk.");
      }

      uploadedFiles += chunk.length;
      batchUploadStatus.value = `Uploaded ${uploadedFiles}/${totalFiles} files (chunk ${chunkIndex + 1}/${chunks.length})`;
    }

    batchUploadStatus.value = `Upload completed (${uploadedFiles}/${totalFiles}). Waiting for processing...`;
    await pollBatchProgress(taskNo);
  } catch (error) {
    batchError.value =
      error instanceof Error ? error.message : "Batch processing failed.";
  } finally {
    isBatchRunning.value = false;
  }
}

async function pollBatchProgress(taskNo: number) {
  batchPolling.value = true;

  for (let attempt = 0; attempt < MAX_POLL_ATTEMPTS; attempt += 1) {
    if (!batchPolling.value) {
      return;
    }

    try {
      const data = await fetchApiJson(
        `${apiBase}/getProgressStatus/${taskNo}`,
        "GET"
      );
      const snapshot = data?.task_list?.[0];
      const stage = snapshot?.task_status;
      const percentage = snapshot?.percentage;
      const nFmt = snapshot?.n_fmt;
      const totalFmt = snapshot?.total_fmt;

      if (stage) {
        batchProgressStatus.value = `Stage: ${stage}, ${percentage}% (${nFmt}/${totalFmt})`;
      } else if (data?.msg) {
        batchProgressStatus.value = String(data.msg);
      } else {
        batchProgressStatus.value = "Waiting for worker progress logs...";
      }

      if (stage === "final") {
        await loadBatchResultSummary(taskNo);
        batchPolling.value = false;
        return;
      }
    } catch (error) {
      const message =
        error instanceof Error ? error.message : "Failed to check progress.";
      batchProgressStatus.value = message;
    }

    await delay(POLL_INTERVAL_MS);
  }

  batchPolling.value = false;
  batchProgressStatus.value = "Polling timed out. The task may still be running on server.";
}

async function loadBatchResultSummary(taskNo: number) {
  try {
    const result = await fetchApiJson(`${apiBase}/getResult/${taskNo}`, "POST");
    if (Number(result?.code) !== 1) {
      throw new Error(result?.msg || "Failed to read result list.");
    }
    const count = Array.isArray(result?.fileList) ? result.fileList.length : 0;
    batchResultSummary.value = `Completed. Processed result files: ${count}`;
  } catch (error) {
    batchResultSummary.value = "";
    batchError.value =
      error instanceof Error ? error.message : "Failed to read batch result summary.";
  }
}

function buildBlurLabelList() {
  return blurAreas.value.map((area, index) => ({
    classCode: "0",
    labelId: `#${index + 1}`,
    pX: area.pX,
    pY: area.pY,
    pW: area.pW,
    pH: area.pH,
    tW: naturalSize.value.w,
    tH: naturalSize.value.h,
  }));
}

async function downloadBatchResults() {
  if (!batchTaskNo.value || isDownloadingResults.value || isBatchRunning.value) {
    return;
  }

  isDownloadingResults.value = true;
  batchError.value = "";
  batchDownloadStatus.value = "";

  try {
    const taskNo = batchTaskNo.value;
    const result = await fetchApiJson(`${apiBase}/getResult/${taskNo}`, "POST");
    if (Number(result?.code) !== 1) {
      throw new Error(result?.msg || "Failed to load result list.");
    }

    const fileList = Array.isArray(result?.fileList) ? result.fileList : [];
    if (fileList.length === 0) {
      batchDownloadStatus.value = "No result files to download.";
      return;
    }

    let downloaded = 0;
    for (const file of fileList) {
      const fileName = extractFileName(String(file?.resultPath ?? ""));
      if (!fileName) {
        continue;
      }

      const text = await fetchApiText(
        `${apiBase}/getFile/${taskNo}/${encodeURIComponent(fileName)}`,
        "GET"
      );
      const maybeError = parseApiErrorMessage(text);
      if (maybeError) {
        throw new Error(maybeError);
      }

      triggerDownloadFromBase64(fileName, text.trim());
      downloaded += 1;
      batchDownloadStatus.value = `Downloaded ${downloaded}/${fileList.length}`;
      await delay(120);
    }

    batchDownloadStatus.value = `Download completed (${downloaded} files).`;
  } catch (error) {
    batchError.value =
      error instanceof Error ? error.message : "Failed to download batch results.";
  } finally {
    isDownloadingResults.value = false;
  }
}

async function fetchApiJson(url: string, method: "GET" | "POST", payload?: unknown) {
  const response = await fetch(url, {
    method,
    headers: payload ? { "Content-Type": "application/json" } : undefined,
    body: payload ? JSON.stringify(payload) : undefined,
  });

  const text = await response.text();
  let data: any = {};
  if (text) {
    try {
      data = JSON.parse(text);
    } catch {
      throw new Error(`API response is not JSON: ${text.slice(0, 180)}`);
    }
  }

  if (!response.ok) {
    throw new Error(data?.msg || `Request failed (${response.status})`);
  }
  return data;
}

async function fetchApiText(url: string, method: "GET" | "POST") {
  const response = await fetch(url, { method });
  const text = await response.text();

  if (!response.ok) {
    const message = parseApiErrorMessage(text);
    throw new Error(message || `Request failed (${response.status})`);
  }

  return text;
}

function buildFileChunks(files: File[], maxBase64Bytes: number) {
  const chunks: File[][] = [];
  let current: File[] = [];
  let currentSize = 0;

  for (const file of files) {
    const estimated = estimateBase64Size(file);
    if (estimated > maxBase64Bytes) {
      throw new Error(`File too large for one chunk: ${file.name}`);
    }

    if (current.length > 0 && currentSize + estimated > maxBase64Bytes) {
      chunks.push(current);
      current = [];
      currentSize = 0;
    }

    current.push(file);
    currentSize += estimated;
  }

  if (current.length > 0) {
    chunks.push(current);
  }

  return chunks;
}

function estimateBase64Size(file: File) {
  return Math.ceil((file.size * 4) / 3) + 512;
}

function buildBatchApiFileName(file: File, index: number) {
  const relative = getRelativePath(file);
  const parts = relative.split(/[\\/]/);
  const rawName = parts[parts.length - 1] || file.name;
  const base = sanitizeBaseName(getFileNameWithoutExt(rawName)) || "image";
  return `${base}_${String(index).padStart(6, "0")}`;
}

function extractFileName(pathValue: string) {
  const normalized = pathValue.replace(/\\/g, "/");
  const parts = normalized.split("/");
  return parts[parts.length - 1] || "";
}

function parseApiErrorMessage(text: string) {
  const trimmed = text.trim();
  if (!trimmed.startsWith("{")) {
    return "";
  }
  try {
    const data = JSON.parse(trimmed);
    if (data && typeof data === "object" && "code" in data && Number(data.code) !== 1) {
      return String(data.msg || "Python API error");
    }
  } catch {
    return "";
  }
  return "";
}

function triggerDownloadFromBase64(fileName: string, base64Data: string) {
  const mime = getMimeTypeFromName(fileName);
  const byteChars = window.atob(base64Data);
  const byteNumbers = new Array(byteChars.length);
  for (let i = 0; i < byteChars.length; i += 1) {
    byteNumbers[i] = byteChars.charCodeAt(i);
  }
  const byteArray = new Uint8Array(byteNumbers);
  const blob = new Blob([byteArray], { type: mime });
  const url = URL.createObjectURL(blob);

  const link = document.createElement("a");
  link.href = url;
  link.download = fileName;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);

  window.setTimeout(() => {
    URL.revokeObjectURL(url);
  }, 1000);
}

function getMimeTypeFromName(fileName: string) {
  const ext = normalizeExtension(getFileExtension(fileName));
  if (ext === ".png") return "image/png";
  if (ext === ".jpg") return "image/jpeg";
  if (ext === ".mp3") return "audio/mpeg";
  return "application/octet-stream";
}

function sanitizeBaseName(value: string) {
  return value
    .normalize("NFKD")
    .replace(/[^\x00-\x7F]/g, "")
    .replace(/[^a-zA-Z0-9_-]/g, "_")
    .replace(/_+/g, "_")
    .replace(/^_+|_+$/g, "");
}

function getRelativePath(file: File) {
  const withPath = file as File & { webkitRelativePath?: string };
  return withPath.webkitRelativePath || file.name;
}

function isSupportedImageFile(file: File) {
  const ext = normalizeExtension(getFileExtension(file.name));
  return ext === ".png" || ext === ".jpg";
}

function getFileExtension(fileName: string) {
  const dotIndex = fileName.lastIndexOf(".");
  if (dotIndex === -1) {
    return "";
  }
  return fileName.slice(dotIndex).toLowerCase();
}

function normalizeExtension(extension: string) {
  if (extension === ".jpeg") {
    return ".jpg";
  }
  return extension;
}

function getFileNameWithoutExt(fileName: string) {
  const dotIndex = fileName.lastIndexOf(".");
  if (dotIndex === -1) {
    return fileName;
  }
  return fileName.slice(0, dotIndex);
}

function buildApiSafeFileName(originalName: string) {
  const base = sanitizeBaseName(getFileNameWithoutExt(originalName).trim()) || "upload";
  return `${base}_${Date.now()}`;
}

function toBase64(file: File) {
  return new Promise<string>((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      const dataUrl = String(reader.result ?? "");
      const base64 = dataUrl.split(",")[1] ?? "";
      resolve(base64);
    };
    reader.onerror = () => reject(new Error("Failed to encode file as base64."));
    reader.readAsDataURL(file);
  });
}

function clamp(value: number, min: number, max: number) {
  return Math.max(min, Math.min(max, value));
}

function round(value: number) {
  return Number(value.toFixed(4));
}

function delay(ms: number) {
  return new Promise<void>((resolve) => {
    window.setTimeout(() => resolve(), ms);
  });
}
</script>
