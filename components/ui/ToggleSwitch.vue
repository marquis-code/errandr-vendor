<template>
  <button
    type="button"
    role="switch"
    :aria-checked="modelValue"
    :aria-label="label"
    :disabled="disabled"
    class="relative inline-flex h-6 w-11 shrink-0 items-center rounded-full transition-colors focus:outline-none focus:ring-2 disabled:opacity-50"
    :class="[modelValue ? onClass : 'bg-gray-300', focusRing]"
    @click="$emit('update:modelValue', !modelValue)"
  >
    <span
      class="inline-block h-5 w-5 transform rounded-full bg-white shadow-sm transition-transform"
      :class="modelValue ? 'translate-x-[22px]' : 'translate-x-0.5'"
    />
  </button>
</template>

<script setup lang="ts">
/**
 * One switch for the whole app.
 *
 * The previous toggles drew their knob with an `after:` pseudo-element attached to the wrapper and let a sibling text block
 * decide how much room was left. When the container narrowed the control collapsed to nothing while still being clickable
 * nowhere in particular. This is three real elements with fixed sizes and `shrink-0`, so it cannot disappear.
 */
withDefaults(
  defineProps<{
    modelValue: boolean
    label: string
    onClass?: string
    focusRing?: string
    disabled?: boolean
  }>(),
  { onClass: 'bg-[#FF5C1A]', focusRing: 'focus:ring-[#FF5C1A]/30', disabled: false },
)

defineEmits<{ 'update:modelValue': [boolean] }>()
</script>
