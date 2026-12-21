<script setup>
import { usePwaInstall } from './composables/usePwaInstall'
import { useThemeColor } from './composables/useThemeColor'
import { useStopwatch } from './composables/useStopwatch'

const { isRunning, display, tickFlash, canReset, toggle, reset } =
  useStopwatch()

const {
  canPromptAndroid,
  showIosHint,
  showInstallUi,
  install,
  dismiss,
} = usePwaInstall()

useThemeColor(isRunning)
</script>

<template>
  <div class="app-shell">
    <div class="app-shell__safe-top" aria-hidden="true" />

    <section
      class="app-shell__timer"
      v-motion
      :initial="{ opacity: 0 }"
      :enter="{ opacity: 1, transition: { duration: 400, ease: 'easeOut' } }"
    >
      <div
        class="flex items-baseline justify-center tabular-nums transition-colors duration-200"
        :class="[tickFlash ? 'animate-tick' : '', 'text-zinc-900']"
      >
        <span
          class="font-mono text-[clamp(3.5rem,18vw,5rem)] font-light leading-none tracking-tight"
        >
          {{ display.main }}
        </span>
        <span class="font-mono text-[clamp(1.25rem,6vw,1.75rem)] font-light text-zinc-500">
          .{{ display.fraction }}
        </span>
      </div>

      <button
        type="button"
        class="mt-10 rounded-full px-4 py-1.5 text-sm font-medium text-[#ff5c5c] transition-colors duration-200 hover:text-[#ff4040] active:text-[#e54545] disabled:pointer-events-none disabled:opacity-40 disabled:text-[#ff5c5c]/45"
        :disabled="!canReset"
        @click="reset"
      >
        Reset
      </button>

      <div v-if="showInstallUi" class="mt-6 flex max-w-xs flex-col items-center gap-2 text-center">
        <button
          v-if="canPromptAndroid"
          type="button"
          class="text-sm font-medium text-zinc-700 underline decoration-zinc-400 underline-offset-4"
          @click="install"
        >
          Install on this device
        </button>
        <p v-else-if="showIosHint" class="text-sm leading-snug text-zinc-500">
          To install: tap <strong class="font-medium text-zinc-700">Share</strong>, then
          <strong class="font-medium text-zinc-700">Add to Home Screen</strong>. iOS does not
          show an automatic install banner.
        </p>
        <button
          type="button"
          class="text-xs text-zinc-400"
          @click="dismiss"
        >
          Dismiss
        </button>
      </div>
    </section>

    <button
      type="button"
      class="app-shell__control"
      :class="
        isRunning
          ? 'app-shell__control--stop'
          : 'app-shell__control--start'
      "
      :aria-label="isRunning ? 'Stop' : 'Start'"
      @click="toggle"
    >
      <VIcon
        :name="isRunning ? 'bi-pause-fill' : 'bi-play-fill'"
        :class="
          isRunning
            ? 'size-[clamp(3.5rem,22vw,5.5rem)]'
            : 'size-[clamp(3.5rem,22vw,5.5rem)] translate-x-[0.06em]'
        "
        aria-hidden="true"
      />
    </button>

    <div
      class="app-shell__safe-bottom"
      :class="isRunning ? 'app-shell__safe-bottom--stop' : 'app-shell__safe-bottom--start'"
      aria-hidden="true"
    />
  </div>
</template>