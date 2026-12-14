<template>
  <div ref="root" class="vdp">
    <button type="button" class="vdp-trigger" :class="{ open }" @click="toggle">
      <CalendarDays class="h-4 w-4 vdp-cal" />
      <span :class="{ 'vdp-placeholder': !modelValue }">{{ displayDate || placeholder }}</span>
      <button v-if="modelValue" type="button" class="vdp-clear" aria-label="Clear date" @click.stop="clear"><X class="h-3.5 w-3.5" /></button>
      <ChevronDown v-else class="h-4 w-4 vdp-chev" />
    </button>

    <Transition name="vdp-pop">
      <div v-if="open" class="vdp-pop" @click.stop>
        <div class="vdp-head">
          <button type="button" aria-label="Previous month" @click="moveMonth(-1)"><ChevronLeft class="h-4 w-4" /></button>
          <b>{{ monthLabel }}</b>
          <button type="button" aria-label="Next month" @click="moveMonth(1)"><ChevronRight class="h-4 w-4" /></button>
        </div>
        <div class="vdp-week"><span v-for="d in weekDays" :key="d">{{ d }}</span></div>
        <div class="vdp-days">
          <button
            v-for="(day, index) in calendarDays"
            :key="index"
            type="button"
            class="vdp-day"
            :class="{ blank: !day, selected: day && iso(day) === modelValue, today: day && iso(day) === todayIso }"
            :disabled="!day"
            @click="day && pick(day)"
          >{{ day ? day.getDate() : '' }}</button>
        </div>
        <div class="vdp-quick">
          <button type="button" @click="quick(0)">Today</button>
          <button type="button" @click="quick(6)">Last 7 days</button>
          <button type="button" @click="quick(29)">Last 30 days</button>
        </div>
      </div>
    </Transition>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, watch, onMounted, onBeforeUnmount } from 'vue'
import { CalendarDays, ChevronLeft, ChevronRight, ChevronDown, X } from 'lucide-vue-next'

const props = withDefaults(defineProps<{ modelValue?: string; placeholder?: string }>(), {
  modelValue: '',
  placeholder: 'Select date',
})
const emit = defineEmits<{ 'update:modelValue': [value: string] }>()

const open = ref(false)
const root = ref<HTMLElement | null>(null)
const weekDays = ['S', 'M', 'T', 'W', 'T', 'F', 'S']

const parse = (value?: string) => {
  if (!value) return null
  const [y, m, d] = value.split('-').map(Number)
  if (!y || !m || !d) return null
  return new Date(y, m - 1, d)
}
const iso = (date: Date) => `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`
const today = new Date()
const todayIso = iso(today)
const view = ref(new Date(today.getFullYear(), today.getMonth(), 1))

const displayDate = computed(() => {
  const d = parse(props.modelValue)
  return d ? d.toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' }) : ''
})
const monthLabel = computed(() => view.value.toLocaleDateString('en-GB', { month: 'long', year: 'numeric' }))
const calendarDays = computed(() => {
  const first = new Date(view.value.getFullYear(), view.value.getMonth(), 1)
  const total = new Date(view.value.getFullYear(), view.value.getMonth() + 1, 0).getDate()
  const cells: (Date | null)[] = []
  for (let i = 0; i < first.getDay(); i++) cells.push(null)
  for (let d = 1; d <= total; d++) cells.push(new Date(view.value.getFullYear(), view.value.getMonth(), d))
  while (cells.length % 7 !== 0) cells.push(null)
  return cells
})

const toggle = () => {
  open.value = !open.value
  const chosen = parse(props.modelValue)
  if (chosen) view.value = new Date(chosen.getFullYear(), chosen.getMonth(), 1)
}
const clear = () => { emit('update:modelValue', ''); open.value = false }
const pick = (day: Date) => { emit('update:modelValue', iso(day)); open.value = false }
const quick = (daysAgo: number) => {
  const d = new Date()
  d.setDate(d.getDate() - daysAgo)
  emit('update:modelValue', iso(d))
  open.value = false
}
const moveMonth = (offset: number) => {
  view.value = new Date(view.value.getFullYear(), view.value.getMonth() + offset, 1)
}
const onPointerDown = (event: Event) => {
  if (root.value && !root.value.contains(event.target as Node)) open.value = false
}
const onKey = (event: KeyboardEvent) => { if (event.key === 'Escape') open.value = false }

watch(() => props.modelValue, (value) => {
  const d = parse(value)
  if (d) view.value = new Date(d.getFullYear(), d.getMonth(), 1)
})
onMounted(() => {
  document.addEventListener('pointerdown', onPointerDown)
  document.addEventListener('keydown', onKey)
})
onBeforeUnmount(() => {
  document.removeEventListener('pointerdown', onPointerDown)
  document.removeEventListener('keydown', onKey)
})
</script>

<style scoped>
.vdp { position: relative; width: 100%; }
.vdp-trigger { display: flex; align-items: center; gap: 6px; width: 100%; height: 40px; border: 1px solid #e5dbce; border-radius: 11px; background: #fff; padding: 0 10px; color: #17110c; font: inherit; font-size: 10px; font-weight: 700; text-align: left; cursor: pointer; }
.vdp-trigger.open, .vdp-trigger:focus-visible { border-color: #f26a2e; outline: none; box-shadow: 0 0 0 3px rgba(242,106,46,.1); }
.vdp-trigger span { flex: 1; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.vdp-cal { flex: none; color: #f26a2e; width: 15px; height: 15px; }
.vdp-chev { flex: none; color: #9c8d7e; width: 14px; height: 14px; }
.vdp-placeholder { color: #a39688; font-weight: 500; }
.vdp-clear { display: grid; place-items: center; flex: none; width: 20px; height: 20px; border: 0; border-radius: 999px; background: #f4ebe1; color: #796b5d; cursor: pointer; }
.vdp-pop { position: absolute; z-index: 90; top: calc(100% + 6px); left: 0; width: min(300px, calc(100vw - 42px)); border: 1px solid #e6dbcd; border-radius: 15px; background: #fffdf9; padding: 12px; box-shadow: 0 18px 40px rgba(40,25,12,.18); }
.vdp-head { display: flex; align-items: center; justify-content: space-between; gap: 8px; margin-bottom: 8px; }
.vdp-head b { font-size: 11px; font-weight: 900; letter-spacing: -.02em; }
.vdp-head button { display: grid; place-items: center; width: 27px; height: 27px; border: 1px solid #e9dfd3; border-radius: 8px; background: #fff; color: #594c40; cursor: pointer; }
.vdp-week, .vdp-days { display: grid; grid-template-columns: repeat(7, 1fr); gap: 2px; }
.vdp-week span { padding: 5px 0; color: #a19384; font-size: 7px; font-weight: 900; text-align: center; }
.vdp-day { height: 29px; border: 0; border-radius: 8px; background: transparent; color: #4e4339; font: inherit; font-size: 9px; font-weight: 700; cursor: pointer; }
.vdp-day:hover { background: #fff0e4; color: #c45320; }
.vdp-day.blank { visibility: hidden; pointer-events: none; }
.vdp-day.today { box-shadow: inset 0 0 0 1px #f26a2e; color: #c45320; font-weight: 900; }
.vdp-day.selected { background: #17110c; color: #fff; font-weight: 900; }
.vdp-quick { display: flex; gap: 4px; margin-top: 9px; border-top: 1px solid #eee4d8; padding-top: 8px; }
.vdp-quick button { flex: 1; border: 1px solid #e6dbce; border-radius: 7px; background: #fff; padding: 6px 3px; color: #65584b; font: inherit; font-size: 7px; font-weight: 800; cursor: pointer; }
.vdp-pop-enter-active, .vdp-pop-leave-active { transition: opacity .16s ease, transform .16s ease; }
.vdp-pop-enter-from, .vdp-pop-leave-to { opacity: 0; transform: translateY(-5px) scale(.98); }
@media (min-width: 1024px) { .vdp-pop { width: 300px; } }
</style>
