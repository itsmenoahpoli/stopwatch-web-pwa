import { OhVueIcon } from 'oh-vue-icons'
import { MotionPlugin } from '@vueuse/motion'
import { registerSW } from 'virtual:pwa-register'
import { createApp } from 'vue'
import './icons.js'
import './style.css'
import App from './App.vue'

registerSW({ immediate: true })

createApp(App)
  .use(MotionPlugin)
  .component('VIcon', OhVueIcon)
  .mount('#app')