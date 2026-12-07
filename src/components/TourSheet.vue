<template>
  <div
    v-touch="stepSwipe"
    :style="cssVars"
    :class="[
      'tour-sheet',
      'tour-text',
      'selected-info',
      smallSize ? 'selected-info-tall' : '',
      'info-box',
      swipeToClose ? 'tour-sheet-swipe' : '',
      swipeSteps ? 'tour-sheet-swipe-steps' : ''
    ]"
  >
    <!-- swipe down (on a touchscreen), or tap or click, to close, in place of the X -->
    <button
      v-if="swipeToClose"
      v-touch="{ down: () => emit('close') }"
      type="button"
      class="tour-sheet-grab"
      :aria-label="closeLabel"
      :title="closeLabel"
      @click="emit('close')"
    ></button>
    <!-- outside .selected-info-scroll so it stays in the corner rather than
         scrolling away with the step's text -->
    <v-tooltip
      v-if="showClose && !swipeToClose"
      :text="closeLabel"
      location="start"
    >
      <template #activator="{ props: tooltipProps }">
        <v-icon
          v-bind="tooltipProps"
          class="tour-sheet-close"
          icon="mdi-close"
          role="button"
          :aria-label="closeLabel"
          tabindex="0"
          @click="emit('close')"
          @keyup.enter="emit('close')"
        />
      </template>
    </v-tooltip>
    <!-- fill either slot to replace the step's own content, so callers can put
     something else in this box without passing it all in as props -->
    <div class="selected-info-scroll">
      <slot :step="stepContent">
        <div
          v-if="stepContent"
          class="selected-info-tour"
        >
          <h3 v-if="stepContent.title">
            {{ stepContent.title }}
          </h3>
          <p
            v-for="(paragraph, i) in stepContent.text"
            :key="i"
          >
            <!-- eslint-disable-next-line vue/no-v-html -->
            <span v-html="simpleMarkdownParse(paragraph)" />
          </p>
        </div>
      </slot>
    </div>
    <!-- between the scrolling content and Back/Next: for something that belongs on the card but shouldn't scroll
         away with the step's text (RomanFirstLook puts the controls here on phones) -->
    <slot name="before-controls"></slot>
    <template v-if="showControls">
      <slot
        name="controls"
        :step="stepContent"
        :props="props"
      >
        <div class="tour-text-controls">
          <slot
            v-if="!hidePrevious"
            name="back"
            :button-props="backButtonProps"
          >
            <v-btn
              v-bind="backButtonProps"
              :class="{ 'tour-back-button-hidden': stepIndex === 0 && !showBackOnFirstStep }"
              :disabled="disablePrevious"
              @click="previous"
            >
              {{ backText }}
            </v-btn>
          </slot>

          <v-breadcrumbs
            v-if="showBreadcrumbs"
            class="tour-dots"
            :items="steps"
            divider=""
          >
            <template #item="{index}">
              <button
                v-if="stepShown(index)"
                :class="['tour-dot', { 'tour-dot-active': index === stepIndex }]"
                @click="() => goToStep(index)"
              >
                ⬤
              </button>
            </template>
          </v-breadcrumbs>
          <v-spacer v-else />
          <slot
            v-if="!hideNext"
            name="next"
            :button-props="nextButtonProps"
          >
            <!-- hidden rather than removed on the last step, like Back on the first, so the dots stay centred -->
            <v-btn
              v-bind="nextButtonProps"
              :class="{ 'tour-next-button-hidden': stepIndex >= steps.length - (showNextOnLastStep ? 0 : 1) }"
              :disabled="disableNext"
              @click="next"
            >
              {{ nextText }}
            </v-btn>
          </slot>
        </div>
      </slot>
    </template>
  </div>
</template>
<script lang="ts">
import {  simpleMarkdownParse } from '@cosmicds/vue-toolkit';
import { BaseTourStepContent, type BaseTourStepOptions, type TourSheetProps } from '@/composables/useTour';

export interface ModifiedProps<O extends BaseTourStepOptions & Partial<O>, S extends BaseTourStepContent<O>> extends TourSheetProps<O, S> {
  /** a swipe left or right across the sheet goes to the next or previous step, wherever Next or Back could */
  swipeSteps?: boolean;
  /** a grab bar along the top that closes the sheet when swiped down (on a touchscreen) or tapped or clicked, in
   *  place of the X */
  swipeToClose?: boolean;
  /** the close X's tooltip and accessible name, for when closing does something more specific than close */
  closeLabel?: string;
  /** hide the Back button, or whatever fills the back slot */
  hidePrevious?: boolean;
  /** hide the Next button, or whatever fills the next slot */
  hideNext?: boolean;
  /** Whether we need to force-reset to the current step before advancing */
  resetBeforeNext?: boolean;
}

</script>
<script setup lang="ts" generic="O extends BaseTourStepOptions & Partial<O>, S extends BaseTourStepContent<O>">
import { computed } from 'vue';

const props = withDefaults(defineProps<ModifiedProps<O,S>>(), {
  smallSize: false,
  showBreadcrumbs: true,
  showNextOnLastStep: false,
  showBackOnFirstStep: false,
  nextText: 'Next',
  backText: 'Back',
  disableNext: false,
  disablePrevious: false,
  showClose: false,
  showControls: true,
  accentColor: "white",
  borderColor: "white",
  backgroundColor: "rgba(10, 5, 21, 0.7)",
  textColor: "white",
  fontSize: "1 rem",
  swipeSteps: false,
  swipeToClose: false,
  closeLabel: "Close",
  hidePrevious: false,
  hideNext: false,
  resetBeforeNext: false,
});

const { stepIndex, stepContent, steps, stepShown } = props.tour;

const cssVars = computed(() => ({
  "--accent-color": props.accentColor,
  "--border-color": props.borderColor,
  "--background-color": props.backgroundColor,
  "--text-color": props.textColor,
  "--font-size": props.fontSize,
}));

// how Back and Next look; the back/next slots get these too, so a caller's buttons match
const backButtonProps = computed(() => ({
  class: ['tour-back-button', { 'px-2': props.smallSize, 'mr-1': props.smallSize }],
  variant: "outlined" as const,
  // not "compact" on small screens: with the 28px height below it took off 12px, leaving
  // a 16px button too short for its own text, which then sat low
  density: "default" as const,
  rounded: "pill" as const,
  // no color: Vuetify would set it inline as the text colour, and the caller couldn't
  // restyle it. The border is the accent colour, from .tour-text-controls below.
}));
const nextButtonProps = computed(() => ({
  ...backButtonProps.value,
  class: ['tour-next-button', { 'px-2': props.smallSize, 'ml-1': props.smallSize }],
}));

const emit = defineEmits<{
  (e: 'previous' | 'next' | 'leave' | 'close'): void;
  (e: 'step', index: number): void;
  // eslint-disable-next-line @typescript-eslint/unified-signatures
  (e: 'reset-before-next'): void;
}>();

function goToStep(index: number) {
  props.tour.goToStep(index);
  emit("step", index);
}

function next() {
  if (props.resetBeforeNext) {
    const current = props.tour.stepIndex.value;
    // eslint-disable-next-line @typescript-eslint/ban-ts-comment
    // @ts-ignore This is fine
    props.tour.steps[current].setup(current, current, { force: true, instant: true });
    emit("reset-before-next");
  }
  props.tour.next();
  emit("next");
}

function previous() {
  props.tour.previous();
  emit("previous");
}

// swipe left for the next step, right for the previous one, as with a carousel; each only where its button
// would work (the buttons' own conditions, less showNextOnLastStep, since there's no step after the last)
const stepSwipe = {
  left: () => {
    if (props.swipeSteps && !props.hideNext && !props.disableNext && stepIndex.value < steps.length - 1) {
      next();
    }
  },
  right: () => {
    if (props.swipeSteps && !props.hidePrevious && !props.disablePrevious && stepIndex.value > 0) {
      previous();
    }
  },
};

</script>

<style scoped lang="less">

p {
  margin-top: 0.5rem;
}

.tour-text p {
  line-height: 1.3;
  margin-top: 0.5em;
}

.tour-text h3 {
  line-height: 1.3;
}

// the floating box is capped at ~50vh, so a step with a full paragraph needs
// tighter spacing to fit. A landscape phone gets a full-height drawer instead
// and has no such pressure, hence keying on the overlay rather than landscape.
.tour-text p {
  margin-top: 0.65em;
}

.tour-text {
  display: flex;
  flex-direction: column;
  flex: 1 1 auto;
  min-height: 0;
  overflow-y: auto;
}

.info-box {
  font-size: var(--font-size);
  color: var(--text-color);
  background: var(--background-color);
  border: 2px solid;
  border-radius: 5px;
  // more room at the sides and bottom, less at the top
  --pad-top: 0.25rem;
  --pad-side: 1rem;
  --pad-bottom: 0.75rem;
  padding: var(--pad-top) var(--pad-side) var(--pad-bottom);
  margin: 0.25rem;
  pointer-events: auto;
  border-color: var(--border-color);
}

// sits over the step title's right end, which is short enough that they don't collide.
// 6px in from the sheet's outer corner on every layout: 4px plus .info-box's 2px border.
// Anchored to the sheet itself (below); otherwise it anchors to whatever box holds the
// sheet, which differs by layout, and a sheet with backdrop-filter becomes its own anchor.
// Every X in the app (but the controls overlay's) looks like this one: mdi-close, 22px, light cyan, 6px in from its
// box's top and right (TabbedSheet's and ImagePicker's match it)
.v-icon.tour-sheet-close {
  position: absolute;
  top: 4px;
  right: 4px;
  z-index: 1;
  font-size: 22px;
  color: rgb(var(--v-theme-primary));
  cursor: pointer;
}

.tour-sheet:has(> .tour-sheet-close) {
  position: relative;
}

// v-touch listens passively; this leaves vertical scrolling (and zoom) to the browser but keeps it from taking
// a sideways swipe for itself (iOS's back-swipe, say), so the step swipe gets it
.tour-sheet-swipe-steps {
  touch-action: pan-y pinch-zoom;
}

// The swipe strip: a thin band across the top holding a grab bar, reaching up through
// the box's top padding to its inner edge and out through the side padding. It stays in
// flow rather than lying over the text, so a touch on the first line isn't a swipe.
// It's the sheet's close control with any pointer (a mouse clicks it), so with it there's no X.
.tour-sheet-grab {
  display: block;
  flex: none;
  position: relative;
  height: 1.5rem;
  padding: 0;
  background: none;
  border: none;
  cursor: pointer;
  margin: calc(-1 * var(--pad-top)) calc(-1 * var(--pad-side)) 0;
  // v-touch listens passively, so without this the browser also gets the swipe (pull-to-refresh on Android)
  touch-action: none;

  &::before {
    content: "";
    position: absolute;
    top: calc(0.5rem - 1.5px);
    --grabber-width: 15%;
    left: calc((100% - var(--grabber-width)) / 2);
    width: var(--grabber-width);
    height: 3px;
    border-radius: 100px;
    // the accent colour, as on Back/Next, so it reads as something to use
    background: var(--accent-color);
  }
}

// the close icon is out of flow, so a long title runs straight under it once the
// box is narrow -- reserve its 24px plus a gap. Keyed on the icon being present
// so a caller that supplies its own close control doesn't get the indent.
.selected-info:has(> .tour-sheet-close) h3 {
  padding-right: 2rem;
}


// the scrollable region: grows to fill whatever space tour-text-controls
// doesn't need, and scrolls on its own so the controls stay visible even
// when a step's text doesn't fit (notably in the floating overlay, where the
// box is capped at ~50vh rather than being full height)
.selected-info-scroll {
  width: 100%;
  flex: 1 1 auto;
  min-height: 0;
  overflow-y: auto;
  // The floating box is sized to its own content, but the responsive font-size
  // makes that a fractional number and the intrinsic height lands a hair under
  // what the text needs -- enough to raise a scrollbar on a step that visibly
  // fits. This absorbs the rounding; text that genuinely overflows still
  // scrolls, since the box stops growing at its max-height.
  padding-bottom: 2px;
}

// The close icon is out of flow, so the step's text wraps around it rather than running
// underneath. Sized to clear the 24px icon, 6px in from the box's corner, with a few px
// to spare at the current padding.
.tour-sheet:has(> .tour-sheet-close) .selected-info-scroll::before {
  content: "";
  float: right;
  width: 1.25rem;
  height: 1.75rem;
}

.tour-text-controls {
  display: flex;
  flex-direction: row;
  align-items: center;
  width: 100%;
  margin-top: 0.5rem;

  // Scoped to .tour-text-controls, so it catches Back/Next without
  // touching the breadcrumb dots or the buttons a caller puts in
  // the controls slot.
  .v-btn,
  :slotted(.v-btn) {
    border: 1px solid var(--accent-color);
  }

  .tour-back-button-hidden,
  .tour-next-button-hidden {
    visibility: hidden;
    pointer-events: none;
  }

  .tour-dots {
    flex: 1 1 0;
    min-width: 0;
    max-width: 14rem;
    margin: 0 auto;
    padding: 0;
    // The farthest apart the dots get, centre to centre: each sits in the middle of
    // a slot this wide, so a tour with few steps keeps them together. When the row
    // is too narrow for that, the slots shrink and the dots close up.
    --tour-dot-max-spacing: 1.5rem;
    justify-content: center;

    // divider="" still renders an empty divider between dots, which Vuetify pads
    // 0 8px; zero it so the slots alone set the spacing. :deep because the
    // dividers are VBreadcrumbs' own elements, which scoped styles don't reach.
    :deep(.v-breadcrumbs-divider) {
      padding: 0;
    }

    button.tour-dot {
      flex: 0 1 var(--tour-dot-max-spacing);
      padding: 0;
      --tour-dot-size: 0.5rem;
      font-size: var(--tour-dot-size);
      line-height: 1;
      color: white;
      background: none;
      border: none;
      cursor: pointer;
    }

    button.tour-dot-active {
      color: var(--accent-color);
      --font-delta: 0.25em;
      font-size: calc(var(--tour-dot-size) + var(--font-delta));
      // vertical only: sideways it keeps its full slot, so the spacing stays even
      margin: calc(-1*var(--font-delta)) 0;
      z-index: 10;
    }
  }
}

// the floating box is the short one, so its buttons shrink to leave the step's
// text as much of it as possible. The drawer layouts are roomier and keep the
// default button size.
.tour-text-controls .v-btn,
.tour-text-controls :slotted(.v-btn) {
  --v-btn-size: 0.75rem;
  --v-btn-height: 28px;
  font-size: var(--v-btn-size);
  min-width: 50px;
  padding: 0 12px;
}

.selected-info-tour {
  padding: 0.2em;
}
</style>
