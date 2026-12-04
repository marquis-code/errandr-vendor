<template>
  <div ref="rootRef" class="relative">
    <button
      ref="triggerRef"
      type="button"
      class="flex w-full items-center justify-between gap-2 rounded-lg border border-transparent bg-gray-50 px-3 py-2 text-left text-base transition-all hover:border-gray-200 focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#FF5C1A]/20"
      :class="[disabled ? 'cursor-not-allowed opacity-50' : '', open ? 'border-[#FF5C1A] bg-white' : '']"
      :disabled="disabled"
      :aria-expanded="open"
      @click.stop="toggle"
    >
      <span class="truncate" :class="selected ? 'font-medium text-gray-900' : 'text-gray-400'">
        {{ selected ? selected.label : placeholder }}
      </span>
      <ChevronDown class="h-4 w-4 shrink-0 text-gray-400 transition-transform" :class="{ 'rotate-180 text-[#FF5C1A]': open }" />
    </button>

    <!--
      The panel is rendered inside the field, not teleported.

      Teleported panels needed a z-index above the drawer that opened them, and the drawer is a transformed, animated surface:
      the list kept landing behind the very form it belonged to. Living in the same stacking context removes that whole class of
      bug — it opens where the field is, and flips up when there is no room below.
    -->
    <div
      v-if="open"
      class="absolute left-0 right-0 z-[70] overflow-hidden rounded-xl border border-gray-100 bg-white shadow-[0_18px_40px_-18px_rgba(15,23,42,0.35)]"
      :class="openUp ? 'bottom-full mb-1' : 'top-full mt-1'"
    >
      <div class="max-h-56 overflow-y-auto p-1.5">
        <button
          v-for="opt in options"
          :key="String(opt.value)"
          type="button"
          class="flex w-full items-center justify-between gap-2 rounded-lg px-3 py-2 text-left text-sm transition-colors hover:bg-gray-50"
          @click.stop="pick(opt)"
        >
          <span :class="opt.value === modelValue ? 'font-bold text-gray-900' : 'font-medium text-gray-700'">
            {{ opt.label }}
          </span>
          <Check v-if="opt.value === modelValue" class="h-3.5 w-3.5 text-[#FF5C1A]" />
        </button>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref } from 'vue'
import { Check, ChevronDown } from 'lucide-vue-next'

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
const openUp = ref(false)
const rootRef = ref<HTMLElement | null>(null)
const triggerRef = ref<HTMLElement | null>(null)

const selected = computed(() => (props.options || []).find((o) => o.value === props.modelValue) || null)

const toggle = () => {
  if (props.disabled) return
  open.value = !open.value
  if (open.value && triggerRef.value) {
    const rect = triggerRef.value.getBoundingClientRect()
    // Flip up when the field sits in the bottom third and there is more room above.
    openUp.value = window.innerHeight - rect.bottom < 240 && rect.top > 240
  }
}

const close = () => { open.value = false }

const pick = (opt: { label: string; value: string | number }) => {
  emit('update:modelValue', opt.value)
  close()
}

const onDocumentPointerDown = (event: Event) => {
  if (!open.value) return
  if (rootRef.value && !rootRef.value.contains(event.target as Node)) close()
}

onMounted(() => document.addEventListener('pointerdown', onDocumentPointerDown, true))
onBeforeUnmount(() => document.removeEventListener('pointerdown', onDocumentPointerDown, true))
</script>
