<template>
  <!-- more than one image to pick from: a menu, with a caret -->
  <v-menu
    v-if="options.length > 1"
    v-model="open"
    location="top"
    :persistent="persistent"
  >
    <template #activator="{ props: activatorProps }">
      <button
        v-bind="activatorProps"
        class="slider-end-picker"
        :style="colorStyle"
        :aria-label="`${ariaLabel}: ${current?.label}`"
      >
        <span class="slider-end-picker-label">{{ current?.label }}</span>
        <font-awesome-icon
          class="slider-end-picker-caret"
          icon="chevron-down"
        />
      </button>
    </template>
    <v-list
      class="slider-end-picker-list"
      density="compact"
      bg-color="background-darker-navy"
    >
      <v-list-item
        v-for="option in options"
        :key="option.value"
        :active="option.value === modelValue"
        base-color="color-tone-gray-1"
        color="color-tone-gray-1"
        @click="modelValue = option.value"
      >
        {{ option.menuLabel ?? option.label }}
      </v-list-item>
    </v-list>
  </v-menu>
  <!-- only one: a plain label, no caret -->
  <span
    v-else
    class="slider-end-picker slider-end-picker--single"
    :style="colorStyle"
  >
    <span class="slider-end-picker-label">{{ current?.label }}</span>
  </span>
</template>

<script setup lang="ts">
import { computed, onUnmounted, watch } from "vue";

export interface SliderEndOption {
  value: string;
  label: string;
  /** the name in the menu, if not the label: the menu has room for more, e.g. "VLA (Radio)" over "VLA" */
  menuLabel?: string;
  /** the label's text color on the slider (a telescope's footprint color); gray if not given. The menu lists every
   *  name in the same gray */
  color?: string;
  /** the label's border color on the slider; gray if not given */
  borderColor?: string;
}

const props = withDefaults(defineProps<{
  options: SliderEndOption[];
  /** names the end for screen readers, e.g. "Underneath" */
  ariaLabel: string;
  /** stays open until something is picked or the button is clicked again, rather than closing on a click elsewhere */
  persistent?: boolean;
}>(), {
  persistent: false,
});

const modelValue = defineModel<string>({ required: true });
const open = defineModel<boolean>("open", { default: false });

const current = computed(() => props.options.find((option) => option.value === modelValue.value));
const colorStyle = computed(() => ({ color: current.value?.color, borderColor: current.value?.borderColor }));

// An open menu closes by itself after 8 seconds if nothing is picked, as the gesture hint (SplashGesture) does,
// however it was opened: by a click, or by a step (openSliderPickers)
const OPEN_TIMEOUT_MS = 8000;
let closeTimer: ReturnType<typeof setTimeout> | undefined;
watch(open, (isOpen) => {
  clearTimeout(closeTimer);
  if (isOpen) {
    closeTimer = setTimeout(() => {
      open.value = false;
    }, OPEN_TIMEOUT_MS);
  }
}, { immediate: true });
onUnmounted(() => clearTimeout(closeTimer));
</script>

<style scoped lang="less">
// A fixed width, so the slider doesn't shift as the picked name changes, in its own (0.8em) font size, so it shrinks
// with the text. A longer name than fits beside the caret is cut off with an ellipsis (the menu shows it in full).
// Wider would squeeze the slider's track on a phone.
.slider-end-picker {
  flex: none;
  width: 7em;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 0.3em;
  font-weight: bold;
  font-size: 0.8em;
  white-space: nowrap;
  color: white;
  background: rgb(51, 51, 51);
  border: 1px solid #bbb;
  border-radius: 10px;
  padding: 0.25rem 0.35rem;
  pointer-events: auto;
}

button.slider-end-picker:hover {
  cursor: pointer;
}

.slider-end-picker-label {
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
}

// gray whatever the label's color
.slider-end-picker-caret {
  flex: none;
  font-size: 0.75em;
  color: #bbb;
}

// the picked one stands out from the rest: a lighter navy fill and bold light-cyan text, in place of Vuetify's faint
// active tint
.slider-end-picker-list .v-list-item--active {
  background: rgb(var(--v-theme-roman-dark-navy));
  color: rgb(var(--v-theme-roman-light-cyan)) !important;

  :deep(.v-list-item__overlay) {
    opacity: 0;
  }
}
</style>
