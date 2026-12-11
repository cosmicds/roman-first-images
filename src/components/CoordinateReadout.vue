<template>
  <slot
    :ra-rad="raRad"
    :dec-rad="decRad"
    :zoom-deg="zoomDeg"
  >
    <div
      class="coordinates info-box"
      :style="cssVars"
    >
      <div class="coordinates-content">
        <span class="coordinate-item">RA: {{ raDisplay }}</span>
        <span class="coordinate-item">Dec: {{ decDisplay }}</span>
        <span v-if="showFov" class="coordinate-item">FOV: {{ fovDisplay }}</span>
      </div>
    </div>
  </slot>
</template>

<script setup lang="ts">
import { computed } from "vue";
import { storeToRefs } from "pinia";
import { fmtHours, fmtDegLat, R2D } from "@wwtelescope/astro";
import { engineStore } from "@wwtelescope/engine-pinia";

interface Props {
  decimalCoordinates?: boolean;
  showFov?: boolean;
  orientation?: "row" | "column",
}

const props = withDefaults(defineProps<Props>(), {
  decimalCoordinates: false,
  showFov: false,
  orientation: "row",
});

const cssVars = computed(() => ({
  "--orientation": props.orientation,
}));

const store = engineStore();
const { raRad, decRad, zoomDeg } = storeToRefs(store);

const raDisplay = computed(() => {
  return props.decimalCoordinates
    ? (raRad.value * R2D).toFixed(6)
    : fmtHours(raRad.value, "h", "m", 0, "s");
});
const decDisplay = computed(() => {
  return props.decimalCoordinates
    ? (decRad.value * R2D).toFixed(6)
    : fmtDegLat(decRad.value);
});

const fovDisplay = computed(() => {
  const fovDeg = zoomDeg.value / 6;
  if (fovDeg >= 1) {
    return `${fovDeg.toFixed(2)}°`;
  }
  const fovArcmin = fovDeg * 60;
  if (fovArcmin >= 1) {
    return `${fovArcmin.toFixed(1)}'`;
  }
  return `${(fovArcmin * 60).toFixed(1)}"`;
});
</script>

<style scoped lang="less">
.coordinates {
  .coordinates-content {
    display: flex;
    flex-wrap: wrap;
    column-gap: 1rem;
    row-gap: 0.25rem;
    font-family: monospace;
    justify-content: center;
    flex-direction: var(--orientation);
  }

  .coordinate-item {
    white-space: nowrap;
  }
}
</style>
