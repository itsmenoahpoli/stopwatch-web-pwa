<script setup>
import { ref, toRef } from 'vue'
import { formatLapMs } from '../composables/useStopwatch'
import { useCameraLapDetector } from '../composables/useCameraLapDetector'

const props = defineProps({
  isRunning: { type: Boolean, required: true },
  display: { type: Object, required: true },
  tickFlash: { type: Boolean, required: true },
  laps: { type: Array, required: true },
  canReset: { type: Boolean, required: true },
})

const emit = defineEmits(['lap', 'toggle', 'reset'])

const videoRef = ref(null)
const showPermissionModal = ref(false)
const userDeclinedModal = ref(false)

const {
  isCameraOn,
  cameraError,
  permissionDenied,
  detectionFlash,
  startCamera,
  stopCamera,
} = useCameraLapDetector(videoRef, {
  isRunning: toRef(props, 'isRunning'),
  onLap: () => emit('lap'),
})

const showDeniedState = () =>
  userDeclinedModal.value || permissionDenied.value

function openPermissionFlow() {
  if (isCameraOn.value) return
  userDeclinedModal.value = false
  permissionDenied.value = false
  showPermissionModal.value = true
}

async function allowCamera() {
  showPermissionModal.value = false
  const ok = await startCamera()
  if (!ok && !permissionDenied.value && cameraError.value) {
    /* unsupported or hardware error — cameraError UI */
  }
}

function declineCamera() {
  showPermissionModal.value = false
  userDeclinedModal.value = true
}

defineExpose({
  startCamera: openPermissionFlow,
  stopCamera,
})
</script>

<template>
  <div class="camera-screen">
    <video
      ref="videoRef"
      class="camera-screen__feed"
      :class="{ 'camera-screen__feed--hidden': !isCameraOn }"
      playsinline
      muted
    />

    <div
      v-if="showDeniedState()"
      class="camera-screen__denied"
      role="alert"
    >
      <VIcon
        name="bi-exclamation-triangle-fill"
        class="camera-screen__denied-icon"
        aria-hidden="true"
      />
      <p class="camera-screen__denied-title">Camera permission required</p>
      <p class="camera-screen__denied-text">
        Approve camera access in your browser or device settings to use camera laps.
      </p>
      <button type="button" class="camera-screen__denied-retry" @click="openPermissionFlow">
        Try again
      </button>
    </div>

    <div
      v-if="showPermissionModal"
      class="camera-permission-modal"
      role="dialog"
      aria-modal="true"
      aria-labelledby="camera-permission-title"
    >
      <button
        type="button"
        class="camera-permission-modal__backdrop"
        aria-label="Dismiss"
        @click="declineCamera"
      />
      <div class="camera-permission-modal__card">
        <h2 id="camera-permission-title" class="camera-permission-modal__title">
          Use your camera?
        </h2>
        <p class="camera-permission-modal__text">
          Camera laps reads motion across the finish line to record laps automatically. Video stays
          on your device.
        </p>
        <div class="camera-permission-modal__actions">
          <button
            type="button"
            class="camera-permission-modal__allow"
            @click="allowCamera"
          >
            Allow camera
          </button>
          <button
            type="button"
            class="camera-permission-modal__decline"
            @click="declineCamera"
          >
            Not now
          </button>
        </div>
      </div>
    </div>

    <template v-if="isCameraOn">
      <div
        class="camera-screen__line"
        :class="detectionFlash ? 'camera-screen__line--flash' : ''"
        aria-hidden="true"
      />

      <span class="camera-screen__beta" role="status">STILL IN BETA</span>

      <button
        type="button"
        class="camera-screen__timer"
        :class="[
          tickFlash ? 'animate-tick' : '',
          isRunning ? 'camera-screen__timer--running' : '',
        ]"
        :aria-label="isRunning ? 'Stop' : 'Start'"
        @click="emit('toggle')"
      >
        <div class="flex items-baseline justify-center tabular-nums text-white">
          <span class="font-mono text-[clamp(2.5rem,14vw,4rem)] font-light leading-none tracking-tight">
            {{ display.main }}
          </span>
          <span class="font-mono text-[clamp(1rem,5vw,1.5rem)] font-light text-white/75">
            .{{ display.fraction }}
          </span>
        </div>
      </button>

      <div class="camera-screen__actions">
        <button
          v-if="isRunning"
          type="button"
          class="camera-screen__pill"
          @click="emit('lap')"
        >
          Lap
        </button>
        <button
          type="button"
          class="camera-screen__pill camera-screen__pill--reset"
          :disabled="!canReset"
          @click="emit('reset')"
        >
          Reset
        </button>
      </div>

      <ul v-if="laps.length" class="camera-screen__laps">
        <li
          v-for="lap in [...laps].reverse()"
          :key="lap.number"
          class="flex justify-between gap-3 font-mono text-[11px] text-white/90"
        >
          <span>Lap {{ lap.number }}</span>
          <span class="tabular-nums">{{ formatLapMs(lap.at) }}</span>
          <span class="tabular-nums text-white/60">+{{ formatLapMs(lap.splitMs) }}</span>
        </li>
      </ul>
    </template>

    <p v-else-if="cameraError && !showDeniedState()" class="camera-screen__error">
      {{ cameraError }}
    </p>
  </div>
</template>