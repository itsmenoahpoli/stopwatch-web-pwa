import { computed, ref, shallowRef } from 'vue'
import { useRafFn } from '@vueuse/core'

function pad(n, len = 2) {
  return String(n).padStart(len, '0')
}

export function useStopwatch() {
  const isRunning = ref(false)
  const startedAt = shallowRef(null)
  const accumulatedMs = ref(0)
  const now = shallowRef(performance.now())
  const tickFlash = ref(false)

  const elapsedMs = computed(() => {
    if (!isRunning.value) return accumulatedMs.value
    return accumulatedMs.value + (now.value - startedAt.value)
  })

  const { pause: pauseRaf, resume: resumeRaf } = useRafFn(
    () => {
      now.value = performance.now()
    },
    { immediate: false },
  )

  function formatElapsed(ms) {
    const totalCs = Math.floor(ms / 10)
    const cs = totalCs % 100
    const totalSec = Math.floor(totalCs / 100)
    const sec = totalSec % 60
    const min = Math.floor(totalSec / 60) % 60
    const hr = Math.floor(totalSec / 3600)

    if (hr > 0) {
      return {
        main: `${hr}:${pad(min)}:${pad(sec)}`,
        fraction: pad(cs),
        compact: false,
      }
    }
    return {
      main: `${pad(min)}:${pad(sec)}`,
      fraction: pad(cs),
      compact: true,
    }
  }

  const display = computed(() => formatElapsed(elapsedMs.value))

  function start() {
    if (isRunning.value) return
    startedAt.value = performance.now()
    isRunning.value = true
    resumeRaf()
    pulseTick()
  }

  function stop() {
    if (!isRunning.value) return
    accumulatedMs.value = elapsedMs.value
    isRunning.value = false
    pauseRaf()
  }

  function toggle() {
    if (isRunning.value) stop()
    else start()
  }

  function reset() {
    pauseRaf()
    isRunning.value = false
    accumulatedMs.value = 0
    startedAt.value = null
    now.value = performance.now()
  }

  function pulseTick() {
    tickFlash.value = true
    window.setTimeout(() => {
      tickFlash.value = false
    }, 350)
  }

  const canReset = computed(() => elapsedMs.value > 0 || isRunning.value)

  return {
    isRunning,
    display,
    tickFlash,
    canReset,
    toggle,
    reset,
    elapsedMs,
  }
}