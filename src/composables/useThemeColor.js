import { watch } from 'vue'

const THEME_LIGHT = '#fafafa'
const THEME_START = '#059669'
const THEME_STOP = '#dc2626'

function isStandaloneDisplay() {
  return (
    window.matchMedia('(display-mode: standalone)').matches ||
    window.matchMedia('(display-mode: fullscreen)').matches ||
    Boolean(navigator.standalone)
  )
}

function setMetaThemeColor(color) {
  let meta = document.querySelector('meta[name="theme-color"]')
  if (!meta) {
    meta = document.createElement('meta')
    meta.setAttribute('name', 'theme-color')
    document.head.appendChild(meta)
  }
  meta.setAttribute('content', color)
}

function applyThemeColor(isRunning) {
  if (isStandaloneDisplay()) {
    setMetaThemeColor(THEME_LIGHT)
    return
  }
  setMetaThemeColor(isRunning ? THEME_STOP : THEME_START)
}

export function useThemeColor(isRunning) {
  watch(isRunning, () => applyThemeColor(isRunning.value), { immediate: true })

  window.matchMedia('(display-mode: standalone)').addEventListener('change', () => {
    applyThemeColor(isRunning.value)
  })
}