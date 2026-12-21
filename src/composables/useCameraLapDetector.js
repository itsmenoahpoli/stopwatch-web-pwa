import { onUnmounted, ref, shallowRef, watch } from 'vue'

const LINE_Y = 0.5
const SAMPLE_COUNT = 40
const BAND_PX = 6
const MOTION_THRESHOLD = 18
const LAP_COOLDOWN_MS = 1500

function luminance(r, g, b) {
  return 0.299 * r + 0.587 * g + 0.114 * b
}

export function useCameraLapDetector(videoRef, { isRunning, onLap }) {
  const isCameraOn = ref(false)
  const cameraError = ref(null)
  const permissionDenied = ref(false)
  const stream = shallowRef(null)
  const detectionFlash = ref(false)

  const canvas = document.createElement('canvas')
  const ctx = canvas.getContext('2d', { willReadFrequently: true })

  let rafId = 0
  let prevLine = null
  let lastLapAt = 0

  function stopLoop() {
    if (rafId) cancelAnimationFrame(rafId)
    rafId = 0
    prevLine = null
  }

  function stopCamera() {
    stopLoop()
    stream.value?.getTracks().forEach((t) => t.stop())
    stream.value = null
    const video = videoRef.value
    if (video) video.srcObject = null
    isCameraOn.value = false
  }

  async function startCamera() {
    cameraError.value = null
    permissionDenied.value = false
    if (!navigator.mediaDevices?.getUserMedia) {
      cameraError.value = 'Camera is not supported in this browser.'
      return false
    }

    try {
      const media = await navigator.mediaDevices.getUserMedia({
        audio: false,
        video: {
          facingMode: { ideal: 'environment' },
          width: { ideal: 1280 },
          height: { ideal: 720 },
        },
      })
      stream.value = media
      const video = videoRef.value
      if (!video) {
        media.getTracks().forEach((t) => t.stop())
        return false
      }
      video.srcObject = media
      await video.play()
      isCameraOn.value = true
      prevLine = null
      lastLapAt = 0
      tick()
      return true
    } catch (err) {
      if (err?.name === 'NotAllowedError' || err?.name === 'PermissionDeniedError') {
        permissionDenied.value = true
        cameraError.value = null
      } else {
        cameraError.value = 'Could not open the camera.'
      }
      return false
    }
  }

  function sampleFinishLine(video) {
    const w = video.videoWidth
    const h = video.videoHeight
    if (!w || !h) return null

    canvas.width = w
    canvas.height = h
    ctx.drawImage(video, 0, 0, w, h)

    const y = Math.floor(h * LINE_Y)
    const y0 = Math.max(0, y - BAND_PX)
    const y1 = Math.min(h, y + BAND_PX)
    const bandH = y1 - y0
    const image = ctx.getImageData(0, y0, w, bandH)

    const samples = new Array(SAMPLE_COUNT)
    const step = w / SAMPLE_COUNT
    for (let i = 0; i < SAMPLE_COUNT; i++) {
      const x = Math.floor(i * step + step / 2)
      let sum = 0
      let count = 0
      for (let row = 0; row < bandH; row++) {
        const idx = (row * w + x) * 4
        sum += luminance(image.data[idx], image.data[idx + 1], image.data[idx + 2])
        count++
      }
      samples[i] = sum / count
    }
    return samples
  }

  function motionScore(a, b) {
    let total = 0
    for (let i = 0; i < a.length; i++) total += Math.abs(a[i] - b[i])
    return total / a.length
  }

  function tick() {
    const video = videoRef.value
    if (!video || !isCameraOn.value) return

    if (isRunning.value) {
      const line = sampleFinishLine(video)
      if (line && prevLine) {
        const score = motionScore(line, prevLine)
        const now = performance.now()
        if (score > MOTION_THRESHOLD && now - lastLapAt > LAP_COOLDOWN_MS) {
          lastLapAt = now
          onLap()
          detectionFlash.value = true
          window.setTimeout(() => {
            detectionFlash.value = false
          }, 200)
        }
      }
      if (line) prevLine = line
    } else {
      prevLine = null
    }

    rafId = requestAnimationFrame(tick)
  }

  watch(isRunning, (running) => {
    if (!running) prevLine = null
  })

  onUnmounted(() => {
    stopCamera()
  })

  return {
    isCameraOn,
    cameraError,
    permissionDenied,
    detectionFlash,
    startCamera,
    stopCamera,
  }
}