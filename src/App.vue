<script setup>
import { useStopwatch } from './composables/useStopwatch'

const { isRunning, display, tickFlash, canReset, toggle, reset } =
  useStopwatch()
</script>

<template>
  <div
    class="app-shell mx-auto grid h-dvh max-w-md grid-rows-2 border-x border-zinc-200 bg-zinc-50"
  >
    <section
      class="flex min-h-0 flex-col items-center justify-center bg-zinc-50 px-6 pt-[env(safe-area-inset-top)]"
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
    </section>

    <button
      type="button"
      class="flex min-h-0 w-full flex-col items-center justify-center border-t border-black/10 pb-[env(safe-area-inset-bottom)] text-white transition-colors duration-200 select-none"
      :class="
        isRunning
          ? 'bg-red-600 active:bg-red-700'
          : 'bg-emerald-600 active:bg-emerald-700'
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
  </div>
</template>