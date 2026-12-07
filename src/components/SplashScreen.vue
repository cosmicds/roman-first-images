<template>
  <v-overlay
    id="splash-overlay"
    :model-value="showSplashScreen"
    absolute
    opacity="0.95"
    scrim="background-darker-navy"
    :style="cssVars"
  >
    <focus-trap>
      <div
        id="splash-screen"
        v-click-outside="closeSplashScreen"
        :style="cssVars"
      >
        <div id="first-splash-row">
          <font-awesome-icon
            id="close-splash-button"
            icon="xmark"
            tabindex="0"
            @click="closeSplashScreen"
            @keyup.enter="closeSplashScreen"
          />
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
            <p>in an interactive "night sky" view.</p>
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
            <v-btn
              class="splash-get-started"
              :density="$vuetify.display.xs ? 'compact' : 'default'"
              :size="$vuetify.display.xs ? 'large' : 'x-large'"
              variant="elevated"
              rounded="lg"
              @click="closeSplashScreen"
              @keyup.enter="closeSplashScreen"
            >
              Let's go!
            </v-btn>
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
      </div>
    </focus-trap>
  </v-overlay>
</template>

<script setup lang="ts">
import { computed } from "vue";
import { FocusTrap } from "focus-trap-vue";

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

const emits = defineEmits(["close"]);

const showSplashScreen = defineModel<boolean>({ default: true });
const splash = new URLSearchParams(window.location.search).get("splash")?.toLowerCase() !== "false";
if (!splash) {
  showSplashScreen.value = false;
}

function closeSplashScreen() {
  showSplashScreen.value = false;
  emits("close");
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
    max-height: 80vh;
    max-width: 90vw;
  }

  @media (min-width: 700px) {
    max-height: 85vh;
    max-width: min(70vw, 800px);
  }

  justify-content: space-around;
  align-content: center;
  padding-top: 2rem;
  padding-bottom: 1rem;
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

  #splash-preview {
    display: block;
    width: 100%;
    height: auto;
  }

  #splash-screen-text {
    // in the grid, the text is in the 2nd column
    display: flex;
    flex-direction: column;
    line-height: 130%;
  }

  .splash-get-started {
    border: 2px solid rgb(var(--v-theme-roman-secondary-blue));
    background-color: rgb(var(--v-theme-background-darker-navy));
    color: rgb(var(--v-theme-roman-light-cyan));
    font-size: calc(1.1 * var(--default-font-size));
    font-weight: bold !important;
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
    margin: clamp(0.5rem, 3vh, 3rem) auto;
    font-size: calc(var(--default-font-size));
    line-height: calc(var(--default-line-height));
    width: 80%;

    @media only screen and (max-width: 600px) {
      width: 80%;
    }
  }

  // logo and "Let's go!" button side by side; wraps to stacked on narrow screens
  #splash-screen-logos {
    display: flex;
    flex-wrap: wrap;
    justify-content: center;
    align-items: center;
    column-gap: 1rem;
    row-gap: 0.5rem;
    margin-bottom: 1rem;

    .splash-get-started {
      margin-top: 0;
    }

    // small screens: logo and button as a centered pair. The row is widened from the 80%-wide
    // acknowledgements block to the splash's content edge (12.5% each side) so the pair fits on one line.
    // The gap is a grid column that is 2rem when there's room and shrinks toward 0 instead of wrapping.
    @media (max-width: 599px) {
      display: grid;
      grid-template-columns: auto minmax(0, 2rem) max-content;
      justify-content: center;
      column-gap: 0;
      margin-inline: -12.5%;

      #roman-logo-link {
        grid-column: 1;
      }

      .splash-get-started {
        grid-column: 3;
        padding-inline: 10px;
        font-size: var(--default-font-size);
        // the logo PNG has transparent padding along its bottom (15 of its 178px rows), so centering on
        // the image box leaves the button low; raise it by half that strip at the 90px logo height
        translate: 0 -4px;
      }
    }

    // large screens: logo stays centered, button is centered between the logo and the splash border.
    @media (min-width: 600px) {
      display: grid;
      grid-template-columns: 1fr auto 1fr;
      column-gap: 0;
      // stretch the row from the 80%-wide acknowledgements block out to the splash border:
      // 12.5% of 80% is the 10% on each side, plus the splash's 2rem padding-inline
      margin-inline: calc(-12.5% - 2rem);

      #roman-logo-link {
        grid-column: 2;
      }

      .splash-get-started {
        grid-column: 3;
        justify-self: center;
        // the logo PNG has ~7px of transparent padding on its right at 150px tall; shift the button
        // half of that left so it's centered on the visible artwork, not the image box
        margin-left: -7px;
        // same for the transparent strip along the logo's bottom (see small screens), at 150px tall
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

    .splash-get-started {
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
  // with the logo hidden, drop the grid so the button is centered on its own
  #splash-screen #splash-screen-logos {
    display: flex;
    margin-inline: auto;

    .splash-get-started {
      margin-left: 0;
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
