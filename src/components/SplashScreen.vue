<template>
  <v-overlay
    id="splash-overlay"
    :model-value="showSplashScreen"
    absolute
    opacity="0.95"
    scrim="background-darker-navy"
    :style="cssVars"
    persistent
    no-click-animation
  >
    <focus-trap>
      <div
        id="splash-screen"
        :style="cssVars"
      >
        <div id="first-splash-row">
          <div
            id="splash-screen-text"
            class="mb-2"
          >
            <img
              id="splash-preview"
              class="mb-4"
              :src="previewSrc"
              :alt="title"
            />
            <p>in an interactive sky view.</p>
          </div>
        </div>

        <div id="splash-screen-acknowledgements">
          <div id="splash-screen-logos">
            <a
              id="roman-logo-link"
              href="https://science.nasa.gov/mission/roman-space-telescope/"
              target="_blank"
              rel="noopener noreferrer"
            >
              <img
                id="roman-large-logo"
                alt="Roman Space Telescope Insignia"
                src="@/assets/Roman-insignia-white.png"
              />
            </a>
            <div class="splash-buttons">
              <v-btn
                class="splash-select"
                :density="$vuetify.display.xs ? 'compact' : 'default'"
                :size="$vuetify.display.xs ? 'large' : 'x-large'"
                variant="elevated"
                rounded="lg"
                @click="closeSplashScreen('tour')"
                @keyup.enter="closeSplashScreen('tour')"
              >
                <template #prepend>
                  <font-awesome-icon icon="signs-post" />
                </template>
                Guide me
              </v-btn>
              <v-btn
                class="splash-select"
                :density="$vuetify.display.xs ? 'compact' : 'default'"
                :size="$vuetify.display.xs ? 'large' : 'x-large'"
                variant="elevated"
                rounded="lg"
                @click="closeSplashScreen('explore')"
                @keyup.enter="closeSplashScreen('explore')"
              >
                <template #prepend>
                  <font-awesome-icon icon="images" />
                </template>
                Let me explore
              </v-btn>
              <!-- a button, as it opens a dialog rather than going anywhere; styled as a text link -->
              <button
                type="button"
                class="splash-whats-new"
                @click="showChanges = true"
              >
                <v-icon
                  icon="mdi-creation"
                  size="small"
                />
                <span>What's new</span>
              </button>
            </div>
            <!-- <credit-logos
              id="splash-screen-credit-logos"
              logo-size="2rem"
              :default-logos="['cosmicds', 'wwt', 'nasa']"
              :extra-logos="cfaExtraLogo"
            /> -->
          </div>

          <span>
            Brought to you by
            <a
              href="https://nasa.gov"
              target="_blank"
              rel="noopener noreferrer"
            >
              NASA
            </a>,
            <a
              href="https://www.cosmicds.cfa.harvard.edu/"
              target="_blank"
              rel="noopener noreferrer"
            >Cosmic Data Stories</a>,
            and
            <a
              href="https://www.worldwidetelescope.org/home/"
              target="_blank"
              rel="noopener noreferrer"
            >WorldWide Telescope</a>
            using First&nbsp;Images from the
            <a
              href="https://science.nasa.gov/mission/roman-space-telescope"
              target="_blank"
              rel="noopener noreferrer"
            >Nancy Grace Roman Space Telescope</a>.
          </span>
        </div>

        <!-- rendered here, not teleported to the page's end (attach), so it's inside the focus trap, which would
             otherwise block clicks on it. Closing it leaves the splash up: only the two buttons above close that -->
        <v-dialog
          v-model="showChanges"
          :attach="true"
          max-width="500px"
        >
          <v-card class="splash-changes-card">
            <div class="splash-changes-title">
              <h3>What's new</h3>
              <font-awesome-icon
                class="splash-changes-close"
                icon="xmark"
                size="lg"
                tabindex="0"
                role="button"
                aria-label="Close What's new"
                @click="showChanges = false"
                @keyup.enter="showChanges = false"
              />
            </div>
            <v-card-text class="pa-0">
              <ul class="splash-changes-list">
                <li
                  v-for="change in changes"
                  :key="change.date"
                >
                  <strong>{{ change.date }}</strong><br>
                  <!-- eslint-disable-next-line vue/no-v-html -- our own text from changes.ts -->
                  <span v-html="change.html"></span>
                </li>
              </ul>
            </v-card-text>
          </v-card>
        </v-dialog>
      </div>
    </focus-trap>
  </v-overlay>
</template>

<script setup lang="ts">
import { computed, ref } from "vue";
import { FocusTrap } from "focus-trap-vue";
import { changes } from "@/changes";

const showChanges = ref(false);

// in public/ (index.html's og:image uses it too); bound as a string so Vite doesn't
// resolve it relative to this file, as it would a literal src="./preview.jpg"
const previewSrc = "./preview.jpg";

const _cfaExtraLogo = [
  {
    src: "./CfA_Logo_Vertical_Reverse.png",
    href: "https://www.cfa.harvard.edu/",
    alt: "Center for Astrophysics | Harvard & Smithsonian Logo",
    name: "cfa",
  },
];

export interface Props {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  cssVars?: any;
  title: string;
  color?: string;
  highlightColor?: string;
}

type ModeSelection = "tour" | "explore";

const props = withDefaults(defineProps<Props>(), {
  cssVars: () => ({}),
});

const cssVars = computed(() => {
  return {
    ...props.cssVars,
    ...{ "--accent-color": props.color == null ? props.cssVars["--accent-color"] : props.color },
    ...{ "--accent-color2": props.highlightColor == null ? props.cssVars["--accent-color2"] : props.highlightColor },
  };
});

const emits = defineEmits<{
  close: [selection: ModeSelection];
}>();

const showSplashScreen = defineModel<boolean>({ default: true });
const splash = new URLSearchParams(window.location.search).get("splash")?.toLowerCase() !== "false";
if (!splash) {
  showSplashScreen.value = false;
}

function closeSplashScreen(selection: ModeSelection) {
  showSplashScreen.value = false;
  emits("close", selection);
}
</script>

<style lang="less">
#splash-overlay {
  align-items: center;
  justify-content: center;
  font-size: min(5vw, 3vh);
  transition:
    width 0.5s,
    height 0.5s;
}

#splash-screen {
  background-color: rgba(var(--v-theme-roman-dark-navy), 0.8);
  color: white;

  @media (max-width: 699px) {
    max-height: 90vh;
    max-width: 90vw;
  }

  @media (min-width: 700px) {
    max-height: 90vh;
    max-width: min(70vw, 800px);
  }

  justify-content: space-around;
  align-content: center;
  // the same above the image and below the credits (the credits block has no bottom margin, to keep them equal)
  padding-top: 1.5rem;
  padding-bottom: 1.5rem;
  padding-inline: 2rem;

  border-radius: 30px;
  border: min(1.2vw, 0.9vh) solid rgb(var(--v-theme-roman-light-cyan));
  overflow: auto;
  font-family: "Source Sans 3", "Roboto", sans-serif;

  div {
    margin-inline: auto;
    text-align: center;
  }

  a {
    color: rgb(var(--v-theme-roman-secondary-blue));
  }
  // make a paragraph inside the div centered horizontally and vertically
  p {
    font-family: "Source Sans 3", "Roboto", sans-serif;
    font-weight: regular;
    vertical-align: middle;
  }

  p.highlight {
    color: rgb(var(--v-theme-roman-light-cyan));
    text-transform: uppercase;
    font-weight: bold;
  }

  p.small {
    font-size: var(--default-font-size);
    font-weight: bold;
  }

  #first-splash-row {
    width: 100%;
  }

  #close-splash-button {
    position: absolute;
    top: 20px;
    right: 20px;
    text-align: end;
    color: white;
    font-size: min(20px, 5vw, 4vh);
    padding: 0.25rem;
    margin: -0.25rem;

    &:hover {
      cursor: pointer;
    }
  }

  // full width, but no taller than 40% of the screen; past that the picture narrows inside its box, keeping its
  // shape, centered (object-fit). The box keeps width: 100%, as the text column takes its width from it.
  // svh: the height with phone browsers' toolbars showing, so the cap doesn't grow when they hide
  #splash-preview {
    display: block;
    width: 100%;
    height: auto;
    max-height: 40svh;
    object-fit: contain;
  }

  #splash-screen-text {
    // in the grid, the text is in the 2nd column
    display: flex;
    flex-direction: column;
    line-height: 130%;
  }

  .splash-buttons {
    display: flex;
    flex-direction: column;
    // the elevated buttons' shadow reaches ~3px below each one, so a smaller gap reads as touching
    gap: 10px;

    // touchscreens: room to tap one button without hitting the other
    @media (pointer: coarse) {
      gap: 16px;
    }

    // desktop (wide, with a mouse or trackpad): a little more room than phones
    @media (min-width: 600px) and (pointer: fine) {
      gap: 14px;
    }
  }

  .splash-select {
    // Vuetify's x-large padding is 24px
    --splash-btn-pad: 16px;
    border: 2px solid rgb(var(--v-theme-roman-secondary-blue));
    background-color: rgb(var(--v-theme-background-darker-navy));
    color: rgb(var(--v-theme-roman-light-cyan));
    font-size: var(--default-font-size);
    font-weight: bold !important;
    // Vuetify's x-large default-density height is 52px
    height: 44px;
    padding-inline: var(--splash-btn-pad);
    // the stacked buttons stretch to the widest one's width; give the label column the spare room, so the icon
    // (the prepend slot) stays at the left edge and the label is centered in the rest
    grid-template-columns: max-content 1fr max-content;

    // the space after the icon, set so the label's letters are centered between the icon's visible right edge and the
    // inside of the right border. Measured on screenshots: at padding + 2px (the boxes matched) the letters sat ~2px
    // right of that, as the icon's box is a little wider than its drawing; 4px less moves them the 2px back
    .v-btn__prepend {
      margin-inline-end: calc(var(--splash-btn-pad) - 2px);
    }
  }

  .splash-whats-new {
    align-self: center;
    display: inline-flex;
    align-items: center;
    gap: 0.3em;
    color: rgb(var(--v-theme-roman-light-cyan));
    font-size: var(--default-font-size);

    // the words only, not the icon
    span {
      text-decoration: underline;
      text-underline-offset: 2px;
    }

    &:hover span {
      text-decoration-thickness: 2px;
    }

    // touchscreens: more room above, so a tap aimed at the link doesn't land on the button over it
    // (18px in all, with the buttons' 16px gap)
    @media (pointer: coarse) {
      margin-top: 2px;
    }

    // desktop: 16px in all, with the buttons' 14px gap
    @media (min-width: 600px) and (pointer: fine) {
      margin-top: 2px;
    }
  }

  .splash-changes-card {
    padding: 1rem;
    border: 2px solid rgb(var(--v-theme-roman-secondary-blue));
    background-color: rgb(var(--v-theme-background-darker-navy));
    color: white;
  }

  .splash-changes-title {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 0.75rem;

    h3 {
      color: rgb(var(--v-theme-roman-light-cyan));
    }
  }

  .splash-changes-close {
    cursor: pointer;
    padding: 0.25rem;
    margin: -0.25rem;
  }

  .splash-changes-list {
    padding-inline-start: 1.25em;
    text-align: start;

    li + li {
      margin-top: 0.75rem;
    }
  }

  #splash-screen-guide {
    margin-block: 1.5em;
    font-size: min(5vw, 4vh);
    line-height: 140%;
    width: 75%;

    .v-col {
      padding: 0;
    }

    .svg-inline--fa {
      color: var(--accent-color);
      margin: 0 10px;
    }
  }

  #splash-screen-acknowledgements {
    // margin-top: 3rem;
    margin: clamp(0.5rem, 3vh, 3rem) auto 0;
    font-size: calc(var(--default-font-size));
    line-height: calc(var(--default-line-height));
    width: 80%;

    @media only screen and (max-width: 600px) {
      width: 80%;
    }
  }

  // logo and buttons as a centered pair, at every size. The row is widened from the 80%-wide
  // acknowledgements block to the splash's content edge (12.5% each side) so the pair fits on one line on
  // phones. The gap is a grid column that is 2rem when there's room and shrinks toward 0 instead of wrapping.
  #splash-screen-logos {
    display: grid;
    grid-template-columns: auto minmax(0, 2rem) max-content;
    justify-content: center;
    align-items: center;
    margin-inline: -12.5%;
    // padding, not margin, above: as the block's first child a top margin would merge into the block's own
    padding-top: 0.75rem;
    margin-bottom: 1.75rem;

    .splash-select {
      margin-top: 0;
    }

    #roman-logo-link {
      grid-column: 1;
    }

    // the grid places its direct child, the buttons' wrapper, not the buttons inside it
    .splash-buttons {
      grid-column: 3;
      // the logo PNG has transparent padding along its bottom (15 of its 178px rows), so centering on
      // the image box leaves the buttons low; raise them by half that strip (4px at the 90px logo height)
      translate: 0 -4px;
    }

    @media (max-width: 599px) {
      .splash-select {
        --splash-btn-pad: 8px;
        // extra room before the icon only; the right side stays at --splash-btn-pad, which the label centering uses
        padding-inline-start: 12px;
        font-size: calc(0.9 * var(--default-font-size));
        // Vuetify's large compact-density height is 32px
        height: 28px;
      }
    }

    @media (min-width: 600px) {
      .splash-buttons {
        // half the logo's bottom strip at its 150px height
        translate: 0 -6px;
      }
    }
  }

  #splash-screen-credit-logos {
    margin-bottom: 1.5rem;

    // a wrapping row, so row-gap adds space only when the logos wrap onto a second line
    #icons-container {
      display: flex;
      flex-wrap: wrap;
      justify-content: center;
      align-items: center;
      row-gap: 1.5em;
    }

    img {
      height: 2.5rem;
      vertical-align: middle;
      margin-inline: 0.5em;
    }

    @media only screen and (max-width: 600px) {
      img {
        height: 40px;
      }
    }

    svg {
      vertical-align: middle;
      height: 24px;
    }
  }
}

@media (max-height: 500px) {
  #splash-screen {
    // display: flex;
    // flex-direction: column;
    // max-width: 200vh;
    // justify-content: center;
    // align-items: center;
    // gap: calc(0.5 * var(--default-line-height));
    overflow: hidden;

    #splash-screen-text {
      line-height: 75%;
    }

    .splash-select {
      margin-bottom: 0;
    }

    #splash-screen-acknowledgements {
      font-size: calc(1.5 * var(--default-font-size));
    }
  }
}

@media (max-height: 310px) {
  #splash-screen {
    width: 50vw;
    padding-block: 10px;
  }
  // keep the button, which now lives in the acknowledgements block
  #roman-logo-link,
  #splash-screen-acknowledgements > span {
    display: none;
  }
  // with the logo hidden, drop the grid so the buttons are centered on their own
  #splash-screen #splash-screen-logos {
    display: flex;
    margin-inline: auto;

    .splash-buttons {
      translate: none;
    }
  }
}

#roman-large-logo {
  display: block;
  height: 90px;
}

@media (min-width: 600px) {
  #roman-large-logo {
    height: 150px;
  }
}
</style>
