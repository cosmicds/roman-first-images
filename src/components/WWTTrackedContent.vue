<script setup lang="ts">
//  eslint-disable @typescript-eslint/no-unused-vars
import { onMounted, onBeforeUnmount, ref, watch } from "vue";
import { useTrackedElements, UseTrackedElementsReturn, TrackedHTMLElement, Offset } from "@/composables/useTrackedElements";

import { Place } from "@wwtelescope/engine";
import { engineStore } from "@wwtelescope/engine-pinia";
import { computed } from "vue";
const store = engineStore();

type Degree = number;
// type Radian = number;
type HourAngle = number;
// type Pixel = number;
const D2R = Math.PI / 180;
// const R2D = 180 / Math.PI;
interface WWTTrackedContentProps {
  containerID?: string;
  ra?: Degree;
  dec?: Degree;
  name?: string;
  place?: Place; // Optional place object, if needed
  offsetRA?: Degree;
  offsetDec?: Degree;
  offsetRadius?: number;
  offsetTheta?: Degree;
  offsetX?: Degree; // Degree offset in the screen X direction
  offsetY?: Degree; // Degree offset in the screen Y direction
  visible?: boolean;
  centerOnClick?: boolean;
  zoomDeg?: Degree | null; // Optional zoom level, if needed
  clickInstant?: boolean; // Optional, if you want to control the instant navigation
  doubleClickInstant?: boolean; // Optional, if you want to control the instant navigation
  showClose?: boolean; // Optional, to add a close button
  closeLabel?: string | ((name: string) => string);
  goToPlace?: boolean; // Optional, if you want it to go to the place and ignore zoomDeg
  debug?: boolean; // Optional, for debugging purposes
}

const props = withDefaults(defineProps<WWTTrackedContentProps>(), {
  visible: true,
  containerID: "",
  centerOnClick: false,
  zoomDeg: null, // use current zoom level if not provided
  clickInstant: false,
  doubleClickInstant: true,
  place: undefined,
  goToPlace: false,
  debug: false,
  close: false,
  closeLabel: "Close",
  name: "default name",
});

const ra = ref<number>(props.ra as unknown as number);
const dec = ref<number>(props.dec as unknown as number);
const name = ref(props.name);
const zoomDeg = computed(() => {
  return props.zoomDeg !== null ? props.zoomDeg : store.zoomDeg;
});

if (props.place) {
  const iset = props.place.get_backgroundImageset() ?? props.place.get_studyImageset();

  if (iset === null) {
    console.warn(`Place ${props.place.get_name()} does not have a background or study imageset.`);
  } else {
    ra.value = ((props.place.get_RA() as HourAngle) * 15) as Degree;
    dec.value = props.place.get_dec();
    name.value = props.name ?? iset.get_name();
  }
}

const ready = ref(false);
const parent = ref<HTMLElement | null>(null);
const trackedElement = ref<TrackedHTMLElement | null>(null);

const closeLabel = computed(() => {
  if (!props.showClose) { return null; };
  if (typeof props.closeLabel === "string") { return props.closeLabel; }
  return props.closeLabel(props.name);
});

function goTo(instant = false) {
  if (ready.value && trackedElement.value !== null) {
    console.log("Current zoomDeg", zoomDeg.value);
    console.log("Current wwt zoomDeg", store.zoomDeg);
    if (props.place && props.goToPlace) {
      store.gotoTarget({
        place: props.place,
        instant,
        noZoom: false,
        trackObject: true,
      });
    } else {
      store.gotoRADecZoom({
        raRad: ra.value * D2R,
        decRad: dec.value * D2R,
        zoomDeg: zoomDeg.value,
        instant: false,
      });
    }
  }
}

const emit = defineEmits<{
  click: [event: MouseEvent];
  dblclick: [event: MouseEvent];
  close: [];
}>();

function onClick(event: MouseEvent) {
  console.log(event);
  if (props.centerOnClick && ready.value && trackedElement.value !== null) {
    goTo(props.clickInstant);
  }
  emit("click", event);
}

function onDoubleClick(event: MouseEvent) {
  if (props.centerOnClick && ready.value && trackedElement.value !== null) {
    goTo(props.doubleClickInstant);
  }
  emit("dblclick", event);
}

const ute = ref<UseTrackedElementsReturn | null>(null);

function makeOffset(props: WWTTrackedContentProps): Offset | null {
  let offset: Offset | null;
  if (props.offsetX != undefined && props.offsetY != undefined) {
    offset = { offsetX: props.offsetX, offsetY: props.offsetY };
  } else if (props.offsetRA != undefined && props.offsetDec != undefined) {
    offset = { offsetRA: props.offsetRA, offsetDec: props.offsetDec };
  } else if (props.offsetRadius != undefined && props.offsetTheta != undefined) {
    offset = { offsetRadius: props.offsetRadius, offsetTheta: props.offsetTheta };
  } else {
    offset = null;
  }
  return offset;
}

const offset = makeOffset(props);


// If we want it maintain the same orientation relative to the Screen we need to use this
// const offsetRA = computed(() => {
//   if (props.offsetX !== undefined && props.offsetY !== undefined ) {
//     return (props.offsetX)  * rot.value.cos + props.offsetY * rot.value.sin;
//   }
//   return props.offsetRa ?? 0;
// });

// const offsetDec = computed(() => {
//   if (props.offsetX !== undefined && props.offsetY !== undefined ) {
//     return -(props.offsetX) * rot.value.sin + props.offsetY * rot.value.cos;
//   }
//   return props.offsetDec ?? 0;
// });

onMounted(() => {
  store
    .waitForReady()
    .then(() => {
      ute.value = useTrackedElements(store) as unknown as typeof ute.value;
      if (!ute.value) {
        console.error("useTrackedElements returned null");
        return;
      }
      trackedElement.value = ute.value.placeElement(
        parent.value as HTMLElement | null,
        {
          ra: ra.value,
          dec: dec.value,
        },
        name.value,
        offset,
      );
      updateVisibility(props.visible);
      ute.value.updateElements();
    })
    .then(() => {
      ready.value = true;
    })
    .catch((error) => {
      console.error(error);
    });
});

onBeforeUnmount(() => {
  if (trackedElement.value) ute.value?.removeTrackedElement(trackedElement.value);
});

function updateVisibility(visible: boolean) {
  const element = trackedElement.value;
  if (element) {
    element.style.visibility = visible ? "visible" : "hidden";
  }
}

watch(() => props.visible, updateVisibility);

watch(
  () => [
    props.ra, props.dec,
    props.offsetRA, props.offsetDec,
    props.offsetRadius, props.offsetTheta,
    props.offsetX, props.offsetY],
  ([newRa, newDec, ..._rest]) => {
    if (!trackedElement.value) return;
    trackedElement.value.move({
      ra: (newRa ?? ra.value),
      dec: (newDec ?? dec.value),
    });
    if (ready.value && ute.value) {
      ute.value.updateElements();
    }
  },
  { immediate: true },
);


const slots = defineSlots<{
  default: {
    ra: number;
    dec: number;
    _name: string;
    offsetDec?: Degree;
    offsetRa?: Degree;
    onClick: (event: MouseEvent) => void;
    onDoubleClick: (event: MouseEvent) => void;
  };
  close: {
    ra: number;
    dec: number;
    _name: string;
    offsetDec?: Degree;
    offsetRa?: Degree;
  };
}>();
</script>

<template>
  <span
    ref="parent"
    type="button"
    class="wwt-tracked-content"
    :aria-label="name"
  >
    <slot
      :ra="ra"
      :dec="dec"
      :_name="name"
      :offset-dec="offsetDec"
      :offset-ra="offsetRA"
      :on-click="onClick"
      :on-double-click="onDoubleClick"
    >
      <button
        :class="['default-wwt-tracked-content-content', { debug: debug }]"
        @click="onClick"
        @dblclick="onDoubleClick"
      >
        {{ name }}
      </button>
    </slot>
    <span
      v-if="showClose"
      class="wwt-tracked-content-close-container"
    >
      <slot
        name="close"
        :ra="ra"
        :dec="dec"
        :_name="name"
        :offset-dec="offsetDec"
        :offset-ra="offsetRA"
      >
        <button
          class="wwt-tracked-close-btn"
          :aria-label="closeLabel ?? 'Close'"
          @click="emit('close')"
        >&times;</button>
      </slot>
    </span>
    <span
      v-if="debug"
      class="tracking-debug-circle tracked-element"
    ></span>
  </span>
</template>

<style lang="less">
.wwt-tracked-content {
  pointer-events: auto;
  user-select: none;
  cursor: pointer;
  width: max-content;
}

.wwt-tracked-content.debug {
  outline: 1px solid red;
}

.default-wwt-tracked-content-content {
  display: inline-block;
  width: 100px;
  height: 100px;
  border-radius: 50%;
  background-color: rgba(255, 255, 255, 0.5);
}

.tracking-debug-circle {
  position: absolute;
  top: 0;
  left: 0;
  width: 10px;
  height: 10px;
  border-radius: 50%;
  background-color: transparent;
  border: 2px solid red;
  transform: translate(-50%, -50%);
}

.wwt-tracked-content-close-container {
  position: absolute;
  top: calc(-0.75em - 8px);
  right: calc(-1em - 8px);
  width: max-content;
}

.wwt-tracked-close-btn {
  width: 16px;
  height: 16px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 0;
  background-color: #EBEBF0;
  opacity: 0.75;
  color: black;
  font-size: 12px;
  font-weight: bold;
  line-height: 1;
  cursor: pointer;
}
</style>
