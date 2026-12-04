<template>
  <div ref="triggerRef" class="relative">
    <button
      type="button"
      class="flex w-full items-center justify-between gap-2 rounded-lg border bg-gray-50 px-3 py-2 text-left text-base transition-all hover:border-gray-200 focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#FF5C1A]/20"
      :class="[disabled ? 'cursor-not-allowed opacity-50' : 'border-transparent', open ? 'border-[#FF5C1A] bg-white' : '']"
      :disabled="disabled"
      :aria-expanded="open"
      @click.stop="toggle"
    >
      <span class="truncate" :class="selected ? 'font-medium text-gray-900' : 'text-gray-400'">
        {{ selected ? selected.label : placeholder }}
      </span>
      <ChevronDown class="h-4 w-4 shrink-0 text-gray-400 transition-transform" :class="{ 'rotate-180 text-[#FF5C1A]': open }" />
    </button>

    <Teleport to="body">
      <div v-if="open" class="fixed inset-0 z-[999]" @click="close">
        <div
          class="absolute overflow-hidden rounded-xl border border-gray-100 bg-white shadow-[0_18px_40px_-18px_rgba(15,23,42,0.35)]"
          :style="panelStyle"
          @click.stop
        >
          <div class="max-h-60 overflow-y-auto p-1.5">
            <button
              v-for="opt in options"
              :key="String(opt.value)"
              type="button"
              class="flex w-full items-center justify-between gap-2 rounded-lg px-3 py-2 text-left text-sm transition-colors hover:bg-gray-50"
              @click="pick(opt)"
            >
              <span :class="opt.value === modelValue ? 'font-bold text-gray-900' : 'font-medium text-gray-700'">
                {{ opt.label }}
              </span>
              <Check v-if="opt.value === modelValue" class="h-3.5 w-3.5 text-[#FF5C1A]" />
            </button>
          </div>
        </div>
      </div>
    </Teleport>
  </div>
</template>

<script setup lang="ts">
import { computed, nextTick, onUnmounted, ref } from 'vue'
import { Check, ChevronDown } from 'lucide-vue-next'

/**
 * A list box we own.
 *
 * Native <select> renders the operating system's menu: it ignores the brand, cannot show a tick, and on iOS it is a
 * full-screen wheel. This keeps every choice inside the app's own surfaces.
 */
const props = withDefaults(
  defineProps<{
    modelValue: string | number | null
    options: Array<{ label: string; value: string | number }>
    placeholder?: string
    disabled?: boolean
  }>(),
  { placeholder: 'Select an option', disabled: false },
)

const emit = defineEmits<{ 'update:modelValue': [string | number] }>()

const open = ref(false)
const triggerRef = ref<HTMLElement | null>(null)
const panelStyle = ref<Record<string, string>>({})

const selected = computed(() => props.options.find((o) => o.value === props.modelValue) || null)

const positionPanel = () => {
  const rect = triggerRef.value?.getBoundingClientRect()
  if (!rect) return
  const width = Math.max(rect.width, 180)
  const below = window.innerHeight - rect.bottom
  const openUp = below < 220 && rect.top > below
  panelStyle.value = {
    left: `${Math.min(rect.left, window.innerWidth - width - 12)}px`,
    width: `${width}px`,
    ...(openUp
      ? { bottom: `${window.innerHeight - rect.top + 6}px` }
      : { top: `${rect.bottom + 6}px` }),
  }
}

const toggle = async () => {
  if (props.disabled) return
  open.value = !open.value
  if (open.value) {
    await nextTick()
    positionPanel()
    window.addEventListener('scroll', close, true)
  }
}

const close = () => {
  open.value = false
  window.removeEventListener('scroll', close, true)
}

const pick = (opt: { label: string; value: string | number }) => {
  emit('update:modelValue', opt.value)
  close()
}

onUnmounted(() => window.removeEventListener('scroll', close, true))
</script>
