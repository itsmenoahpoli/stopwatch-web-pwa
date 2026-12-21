import { computed, onMounted, ref, shallowRef } from 'vue'

const DISMISS_KEY = 'stopwatch-install-dismiss'

function isStandalone() {
  return (
    window.matchMedia('(display-mode: standalone)').matches ||
    window.matchMedia('(display-mode: fullscreen)').matches ||
    Boolean(navigator.standalone)
  )
}

function isIos() {
  return (
    /iphone|ipad|ipod/i.test(navigator.userAgent) &&
    !/crios|fxios|edgios/i.test(navigator.userAgent)
  )
}

export function usePwaInstall() {
  const deferredPrompt = shallowRef(null)
  const dismissed = ref(sessionStorage.getItem(DISMISS_KEY) === '1')
  const standalone = ref(isStandalone())

  const canPromptAndroid = computed(
    () => !standalone.value && !dismissed.value && deferredPrompt.value != null,
  )

  const showIosHint = computed(
    () => !standalone.value && !dismissed.value && isIos(),
  )

  const showInstallUi = computed(
    () => canPromptAndroid.value || showIosHint.value,
  )

  function dismiss() {
    dismissed.value = true
    sessionStorage.setItem(DISMISS_KEY, '1')
  }

  async function install() {
    const prompt = deferredPrompt.value
    if (!prompt) return
    await prompt.prompt()
    await prompt.userChoice
    deferredPrompt.value = null
    dismiss()
  }

  onMounted(() => {
    standalone.value = isStandalone()

    window.addEventListener('beforeinstallprompt', (e) => {
      e.preventDefault()
      deferredPrompt.value = e
    })

    window.addEventListener('appinstalled', () => {
      deferredPrompt.value = null
      standalone.value = true
    })
  })

  return {
    canPromptAndroid,
    showIosHint,
    showInstallUi,
    install,
    dismiss,
    isStandalone: standalone,
  }
}