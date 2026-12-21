<script setup>
const mode = defineModel({ type: String, required: true })

defineProps({
  variant: {
    type: String,
    default: 'light',
    validator: (v) => ['light', 'overlay'].includes(v),
  },
})

const tabs = [
  { id: 'timer', label: 'Timer' },
  { id: 'camera', label: 'Camera laps' },
]
</script>

<template>
  <nav
    class="mode-tabs"
    :class="variant === 'overlay' ? 'mode-tabs--overlay' : 'mode-tabs--light'"
    role="tablist"
    aria-label="Stopwatch mode"
  >
    <button
      v-for="tab in tabs"
      :key="tab.id"
      type="button"
      role="tab"
      class="mode-tabs__item"
      :class="{ 'mode-tabs__item--active': mode === tab.id }"
      :aria-selected="mode === tab.id"
      @click="mode = tab.id"
    >
      {{ tab.label }}
    </button>
  </nav>
</template>