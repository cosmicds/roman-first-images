<script setup lang="ts">

const props = withDefaults(defineProps<{
  labels: string[];
  imageUrls?: string[];
  /** index of the image being shown now; it stays in colour while the others are greyed */
  current?: number;
  /** show the X; without it, the caller closes the picker some other way (or on a choice). Default: true */
  closable?: boolean;
  /** index of the image just picked, highlighted while the picker closes, so the click shows at once */
  picked?: number | null;
}>(), {
  imageUrls: undefined,
  current: undefined,
  closable: true,
  picked: null,
});

const emit = defineEmits<{
  select: [index: number];
  /** a double-click: go to the image instantly. Its two clicks have already sent `select` (the picker is still
      fading out when the second lands), so this only needs to cut the flight short */
  jump: [index: number];
  close: [];
}>();

function getUrl(index: number) {
  const defaultUrl = `https://picsum.photos/id/${(index+1)*100}/500`;
  if (props.imageUrls === undefined || index > (props.imageUrls.length - 1)) {
    return defaultUrl;
  }
  return props.imageUrls[index];
}

</script>

<template>
  <h2 class="image-picker-heading">
    Pick an image to explore
    <!-- the app's one X style (TourSheet's .tour-sheet-close): mdi-close, 22px, light cyan, 6px in -->
    <v-icon
      v-if="closable"
      class="image-picker-close"
      icon="mdi-close"
      role="button"
      aria-label="Close image picker"
      title="Close"
      tabindex="0"
      @click="emit('close')"
      @keyup.enter="emit('close')"
    />
  </h2>
  <div class="image-picker">
    <button
      v-for="(label, index) in labels"
      :key="index"
      :class="[
        'image-picker-button',
        `div${index+1}`,
        index === current ? 'image-picker-current' : 'image-picker-not-current',
        { 'image-picker-picked': index === picked }
      ]"
      :style="{
        '--image-url': `url(${getUrl(index)})`
      }"
      @click="emit('select', index)"
      @dblclick="emit('jump', index)"
    >
      <div class="image-picker-image"></div>
      <span>{{ label }}</span>
    </button>
  </div>
</template>

<!-- can't use less when using / / in grid -->
<style scoped>

/* grid generated with 
https://cssgrid-generator.netlify.app/
using a 4 column by 6 row grid
*/
/*
.image-picker {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  grid-template-rows: repeat(6, 1fr);
  grid-column-gap: 0px;
  grid-row-gap: 0px;
  --gap: 0.5rem;
  gap: var(--gap);
}


.div1 { grid-area: 1 / 1 / 4 / 3; } 
.div2 { grid-area: 1 / 3 / 3 / 5; }
.div3 { grid-area: 4 / 1 / 5 / 3; }
.div4 { grid-area: 3 / 3 / 5 / 5; }
.div5 { grid-area: 5 / 1 / 7 / 3; }
.div6 { grid-area: 5 / 3 / 7 / 5; }

*/

/* more flexible flex based approach */

.image-picker {
  display: flex;
  flex-direction: column;
  flex-wrap: wrap;
  align-items: center;
  align-content: center;
  justify-content: space-between;
  --gap: 0.5rem;
  gap: var(--gap);
  --n-rows: 3;
  --allowance: calc((var(--n-rows) - 1) * var(--gap) / var(--n-rows));
}

.image-picker > .image-picker-button {
  /* if planning 2 columns, the width should be 50%, but too wide and it gets weird, with the height
  there might be a better to control the aspect ratio, but for now this works
   */
  /* follows the screen's height, which sets the tiles' heights, so they keep about the same shape on every screen;
     half the width at most (two columns) */
  width: calc(min(50%, 28svh) - var(--gap)/2);
  aspect-ratio: 1 / 1;
}

/* left column - flex-basis must add up to nearly 100% */
.div1 {order:1; flex-basis: calc(40.85% - var(--allowance)) ;}
.div3 {order:2; flex-basis: calc(30.85% - var(--allowance)) ;}
.div5 {order:3; flex-basis: calc(27.3% - var(--allowance)) ;}

/* right column */
.div2 {order:4; flex-basis: calc(33.3% - var(--gap)) ;}
.div4 {order:5; flex-basis: calc(33.3% - var(--gap)) ;}
.div6 {order:6; flex-basis: calc(33.3% - var(--gap)) ;}

/* begin customization */
.image-picker {
  height: calc(100svh - 3rem);
  padding: 2vw;
  background-color: rgba(0, 0, 0, 0.6);
  backdrop-filter: blur(5px);
}

.image-picker-heading {
  position: relative;
  height: 3rem;
  margin: 0;
  line-height: 3rem;
  text-align: center;
  font-size: 1.25rem;
  color: white;
  background-color: rgba(0, 0, 0, 0.6);
  backdrop-filter: blur(5px);
}

.image-picker-close {
  position: absolute;
  top: 6px;
  right: 6px;
  font-size: 22px;
  color: rgb(var(--v-theme-primary));
  cursor: pointer;
}

/* each tile is a card with a label strip along the bottom */
button.image-picker-button {
  position: relative;
  display: flex;
  align-items: flex-end;
  justify-content: center;
  height: auto;
  padding: 0;
  overflow: hidden;

  text-align: center;
  font-size: max(2vh, 1.5vw);
  font-weight: bold;

  --bw: 6px;
  /* the border and the line over the label, the same light gray on every tile */
  --bc: rgb(var(--v-theme-color-tone-gray-1));
  border: var(--bw) solid var(--bc);
  border-radius: 10px;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.5);
  cursor: pointer;
  transition: transform 0.15s, filter 0.15s;
}

.image-picker-button > span {
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
  width: 100%;
  padding: 0.3em 1em;
  border-top: 2px solid var(--bc);
  background-color: rgba(0, 0, 0, 0.6);
  color: white;
  backdrop-filter: blur(4px);
  max-height: calc(3em + 0.6em);
  
}



/* feedback on press, hover and keyboard focus */
.image-picker-button:active {
  transform: scale(0.97);
  filter: brightness(1.15);
}

@media (hover: hover) {
  .image-picker-button:hover {
    transform: scale(1.02);
    filter: brightness(1.15);
  }
}

.image-picker-button:focus-visible {
  outline: 3px solid white;
  outline-offset: 2px;
}

/* the tile just clicked, while the picker stays up a moment before closing: the splash buttons' light cyan, set off
   from the white keyboard-focus ring */
.image-picker-button.image-picker-picked {
  outline: 3px solid rgb(var(--v-theme-roman-light-cyan));
  outline-offset: 2px;
}

.image-picker-picked .image-picker-image {
  filter: brightness(1.2);
}

/* the image fills the tile, behind the label strip */
.image-picker-image {
  position: absolute;
  inset: 0;
  background-image: var(--image-url);
  background-size: cover;
  background-position: center;
  transition: filter 0.3s;
}

.image-picker-not-current .image-picker-image {
  /*  */
}

.image-picker-button:hover .image-picker-image,
.image-picker-button:focus-visible .image-picker-image {
  filter: brightness(1.1);
}
</style>
