<template>
  <div ref="triggerRef" class="relative">
    <button
      type="button"
      class="flex w-full items-center justify-between gap-2 rounded-lg border bg-gray-50 px-3 py-2 text-left text-base transition-all hover:border-gray-200 focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#FF5C1A]/20"
      :class="[modelValue ? 'border-transparent' : 'border-transparent text-gray-400', open ? 'border-[#FF5C1A] bg-white' : '']"
      :aria-expanded="open"
      @click.stop="toggle"
    >
      <span :class="modelValue ? 'font-medium text-gray-900' : ''">{{ label }}</span>
      <CalendarDays class="h-4 w-4 shrink-0 text-gray-400" />
    </button>

    <Teleport to="body">
      <div v-if="open" class="fixed inset-0 z-[999]" @click="close">
        <div class="absolute rounded-xl border border-gray-100 bg-white p-3 shadow-[0_18px_40px_-18px_rgba(15,23,42,0.35)]" :style="panelStyle" @click.stop>
          <div class="mb-2 flex items-center justify-between">
            <button type="button" class="grid h-8 w-8 place-items-center rounded-full border border-gray-100 text-gray-600" @click="shift(-1)">
              <ChevronLeft class="h-4 w-4" />
            </button>
            <p class="text-sm font-bold text-gray-900">{{ monthLabel }}</p>
            <button type="button" class="grid h-8 w-8 place-items-center rounded-full border border-gray-100 text-gray-600" @click="shift(1)">
              <ChevronRight class="h-4 w-4" />
            </button>
          </div>

          <div class="grid grid-cols-7 gap-0.5">
            <span v-for="d in ['M', 'T', 'W', 'T', 'F', 'S', 'S']" :key="d" class="py-1 text-center text-[10px] font-bold text-gray-400">{{ d }}</span>
          </div>
          <div class="grid grid-cols-7 gap-0.5">
            <button
              v-for="day in days"
              :key="day.key"
              type="button"
              class="aspect-square rounded-lg text-[12px] font-medium transition-colors"
              :class="[
                !day.inMonth ? 'text-gray-300' : 'text-gray-900 hover:bg-gray-50',
                day.selected ? 'bg-[#FF5C1A] !text-white font-bold' : '',
                day.isToday && !day.selected ? 'ring-1 ring-gray-200' : '',
              ]"
              @click="pick(day.date)"
            >
              {{ day.date.getDate() }}
            </button>
          </div>

          <button v-if="modelValue" type="button" class="mt-2 w-full rounded-lg border border-gray-100 py-1.5 text-[11px] font-bold text-gray-500 hover:bg-gray-50" @click="clear">
            Clear date
          </button>
        </div>
      </div>
    </Teleport>
  </div>
</template>

<script setup lang="ts">
import { computed, nextTick, ref } from 'vue'
import { CalendarDays, ChevronLeft, ChevronRight } from 'lucide-vue-next'

/**
 * A single-date picker we own, so a pharmacy expiry date is chosen on the app's calendar rather than the browser's.
 * Emits the ISO date (YYYY-MM-DD) that the API stores.
 */
const props = withDefaults(defineProps<{ modelValue: string | null; placeholder?: string }>(), {
  placeholder: 'Select date',
})

const emit = defineEmits<{ 'update:modelValue': [string | null] }>()

const parseDate = (value?: string | null) => {
  if (!value) return null
  const parts = String(value).slice(0, 10).split('-').map(Number)
  if (parts.length !== 3 || parts.some(Number.isNaN)) return null
  return new Date(parts[0], parts[1] - 1, parts[2])
}

const open = ref(false)
const triggerRef = ref<HTMLElement | null>(null)
const panelStyle = ref<Record<string, string>>({})
const cursor = ref(new Date())
const selectedDate = computed(() => parseDate(props.modelValue))

const label = computed(() =>
  selectedDate.value
    ? selectedDate.value.toLocaleDateString(undefined, { day: 'numeric', month: 'short', year: 'numeric' })
    : props.placeholder,
)

const monthLabel = computed(() => cursor.value.toLocaleDateString(undefined, { month: 'long', year: 'numeric' }))

const sameDay = (a: Date | null, b: Date | null) =>
  !!a && !!b && a.getFullYear() === b.getFullYear() && a.getMonth() === b.getMonth() && a.getDate() === b.getDate()

const days = computed(() => {
  const first = new Date(cursor.value.getFullYear(), cursor.value.getMonth(), 1)
  const offset = (first.getDay() + 6) % 7
  const start = new Date(first.getFullYear(), first.getMonth(), 1 - offset)
  const today = new Date()
  return Array.from({ length: 42 }, (_, i) => {
    const date = new Date(start.getFullYear(), start.getMonth(), start.getDate() + i)
    return {
      key: `${date.getFullYear()}-${date.getMonth()}-${date.getDate()}`,
      date,
      inMonth: date.getMonth() === cursor.value.getMonth(),
      selected: sameDay(date, selectedDate.value),
      isToday: sameDay(date, today),
    }
  })
})

const positionPanel = () => {
  const rect = triggerRef.value?.getBoundingClientRect()
  if (!rect) return
  const width = 268
  const below = window.innerHeight - rect.bottom
  const openUp = below < 320 && rect.top > below
  panelStyle.value = {
    left: `${Math.min(rect.left, window.innerWidth - width - 12)}px`,
    width: `${width}px`,
    ...(openUp ? { bottom: `${window.innerHeight - rect.top + 6}px` } : { top: `${rect.bottom + 6}px` }),
  }
}

const toggle = async () => {
  open.value = !open.value
  if (open.value) {
    cursor.value = selectedDate.value ? new Date(selectedDate.value) : new Date()
    await nextTick()
    positionPanel()
    window.addEventListener('scroll', close, true)
  }
}

const close = () => {
  open.value = false
  window.removeEventListener('scroll', close, true)
}

const shift = (delta: number) => {
  cursor.value = new Date(cursor.value.getFullYear(), cursor.value.getMonth() + delta, 1)
}

const pick = (date: Date) => {
  const iso = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`
  emit('update:modelValue', iso)
  close()
}

const clear = () => {
  emit('update:modelValue', null)
  close()
}
</script>
