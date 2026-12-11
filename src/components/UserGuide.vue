<template>
  <!-- the info sheet's "User Guide" page. (Its type and page-link styles are RomanFirstLook's, shared with Roman's
       science) -->
  <button
    type="button"
    class="info-sheet-page-link"
    @click="emit('open-science')"
  >
    ‹ Back to The Roman Mission
  </button>
  <h1>User Guide</h1>
  <v-container class="pa-0">
    <p>
      This
      <a
        href="https://www.cosmicds.cfa.harvard.edu"
        target="_blank"
        rel="noopener noreferrer"
      >Cosmic Data Story</a>
      provides a contextual, deep dive into the stunning new imagery from the Nancy Grace Roman Space Telescope. You can compare Roman's First Images with observations from other telescopes in space and on the ground.
    </p>
    <p>
      This app is powered by the <a
        href="https://www.worldwidetelescope.org"
        target="_blank"
        rel="noopener noreferrer"
      >WorldWide Telescope</a> (WWT) visualization engine managed by the Center for Astrophysics | Harvard & Smithsonian.
    </p>
    <h2 class="user-guide-header">Sky Navigation</h2>
    <ul class="text-list">
      <li>To navigate the WWT view, use the following controls:</li>
    </ul>
    <v-row
      align="center"
      class="mt-2 mx-3"
    >
      <v-col cols="4">
        <v-chip
          label
          variant="outlined"
        >
          Pan
        </v-chip>
      </v-col>
      <v-col
        cols="8"
        class="py-1"
      >
        <template v-if="!touchscreen">
          <strong>click + drag</strong><br>
          or<br>
          <strong>W-A-S-D</strong> keys
        </template>
        <template v-else>
          <strong>press + drag</strong>
        </template>
      </v-col>
    </v-row>
    <v-row
      align="center"
      class="mx-3"
    >
      <v-col cols="4">
        <v-chip
          label
          variant="outlined"
        >
          Zoom
        </v-chip>
      </v-col>
      <v-col
        cols="8"
        class="py-1"
      >
        <template v-if="!touchscreen">
          <strong>scroll in or out</strong><br>
          or<br>
          <strong>I-O</strong> keys
        </template>
        <template v-else>
          <strong>pinch in or out</strong>
        </template>
      </v-col>
    </v-row>
    <v-row
      align="center"
      class="mx-3"
    >
      <v-col cols="4">
        <v-chip
          label
          variant="outlined"
        >
          Rotate
        </v-chip>
      </v-col>
      <v-col
        cols="8"
        class="py-1"
      >
        <template v-if="!touchscreen">
          <strong>ctrl + click + drag</strong><br>
          or<br>
          <strong>Q-E</strong> keys
        </template>
        <template v-else>
          <strong>2-finger twist</strong>
        </template>
      </v-col>
    </v-row>
    <v-row>
      <v-col cols="12">
        <h2 class="user-guide-header">Main View Buttons</h2>

        <ul class="text-list icon-list">
          <li>
            <font-awesome-icon
              class="bullet-icon button-icon"
              icon="signs-post"
              size="lg"
            ></font-awesome-icon>
            <strong>Tour</strong>: take a guided tour of the current image
          </li>
          <li>
            <font-awesome-icon
              class="bullet-icon button-icon"
              icon="sliders"
              size="lg"
            ></font-awesome-icon>
            <strong>Controls</strong>: show or hide display options
          </li>
          <li>
            <font-awesome-icon
              class="bullet-icon button-icon"
              icon="lightbulb"
              size="lg"
            ></font-awesome-icon>
            <strong>About Image</strong>: learn more about the current image
          </li>
          <li>
            <font-awesome-icon
              class="bullet-icon button-icon"
              icon="info"
              size="lg"
            ></font-awesome-icon>
            <strong>Learn More / About this App</strong>: open this information panel
          </li>
          <li>
            <font-awesome-icon
              class="bullet-icon button-icon"
              icon="images"
              size="lg"
            ></font-awesome-icon>
            <strong>Pick Image</strong>: choose another of Roman's First Images to view!
          </li>
        </ul>

        <h2 class="user-guide-header">Image Actions</h2>
        There are multiple ways to change the image you are viewing.
        <ul class="text-list">
          <li v-if="imagesLoaded.every((loaded) => loaded)">
            <strong>{{ touchscreen ? "Tap " : "Click " }}</strong>
            <font-awesome-icon
              class="button-icon"
              icon="images"
              title="Pick Image"
            ></font-awesome-icon>
            to select and fly to another image.
          </li>
          <li v-if="imagesLoaded.every((loaded) => loaded)">
            <strong>{{ touchscreen ? "Tap" : "Click" }}</strong> the top image label to select and jump instantly to another image.
          </li>
          <li>
            Zoom out in the sky. <strong>{{ touchscreen ? "Tap" : "Click" }}</strong> an image's <strong>label</strong> to fly to
            it, or <strong>double-{{ touchscreen ? "tap" : "click" }}</strong> the label to jump there instantly.
          </li>
        </ul>

        <h2 class="user-guide-header">Points of Interest</h2>
        If "Points of Interest" is checked in the Controls, you will see labels overlaid on the Roman images.

        <ul class="text-list">
          <li><strong>{{ touchscreen ? "tap" : "click" }}</strong> an object's <strong>label</strong> to fly to
            and read about it.</li>
          <li>Places with
            <font-awesome-icon
              icon="image"
              title="picture"
            ></font-awesome-icon> have an image from another telescope to compare. Use the slider that appears to fade between it and the Roman image.
          </li>
          <li>Places with
            <font-awesome-icon
              icon="images"
              title="pictures"
            ></font-awesome-icon> have multiple comparison images. Use the dropdown menus on the slider labels to toggle between them.
          </li>
          <li>Place labels will be hidden when an object is selected. Close the object card to bring back the labels.</li>
        </ul>
        <h2 class="user-guide-header mt-5">Controls</h2>
        <ul class="text-list">
          <li>
            <strong>Roman View</strong>: show or hide the outline of Roman's field of view, the area of sky the Wide Field Instrument sees at once.
            <ul>
              <li>
                <strong>Compare: Webb, Hubble</strong>: show or hide the outlines of the Webb and Hubble telescopes'
                fields of view, for comparison with Roman's.
              </li>
            </ul>
          </li>
          <li><strong>Points of Interest</strong>: show or hide the labels on the images and objects in them.</li>
          <ul>
            <li>
              <strong>Region Circle</strong>: show or hide a circle showing an approximate boundary of a place. It is only active if you have selected an object.
            </li>
          </ul>

          <li>
            <strong>Opacity Slider</strong>: show or hide a slider that fades between two images.
          </li>
          <li>
            <strong>Adjust Image</strong>: show controls for adjusting the brightness and contrast of the image in view. The
            <v-icon
              class="button-icon"
              icon="mdi-restore"
              size="1em"
              title="Reset"
            ></v-icon>
            button beside it or unchecking the box puts the levels back to their default.
          </li>
        </ul>
      </v-col>
    </v-row>

    <v-row>
      <v-col cols="12">
        <div class="credits">
          <h2>App Credits</h2>
          <p>
            Roman imagery, informational text about the mission and Nancy Grace Roman, and suggestions for Points of
            Interest to highlight were provided by the
            <strong><a href="https://science.nasa.gov/mission/roman-space-telescope/first-images/">NASA Roman First Images</a></strong> team.
          </p>
          <h3>
            <a
              href="https://www.cosmicds.cfa.harvard.edu/"
              target="_blank"
              rel="noopener noreferrer"
            >Cosmic Data Stories</a>
          </h3>
          <p>Patricia Udomprasert</p>
          <p>Jonathan Carifio</p>
          <p>John Lewis</p>
          <p>Alyssa Goodman</p>
          <p>With recommendations from Harry Houghton, Susan Sunbury, Mary Dussault, and Erika Wright on the user experience and learning goals.</p>
          <p>Cosmic Data Stories is part of NASA's 
            <a 
              href="https://science.nasa.gov/learn/" 
              target="_blank" 
              rel="noopener noreferrer"
            >Science Activation</a> program.</p>
          <h3>
            <a
              href="https://www.rocketcenter.com/INTUITIVEPlanetarium"
              target="_blank"
              rel="noopener noreferrer"
            ><em>INTUITIVE</em>&reg; Planetarium at the U.S. Space & Rocket Center</a>
          </h3>
          <p>David Weigel</p>

          <h3>
            <a
              href="https://www.worldwidetelescope.org/home"
              target="_blank"
              rel="noopener noreferrer"
            >WorldWide Telescope</a>
          </h3>
          <p>Jonathan Carifio</p>
          <p>David Weigel</p>
          <p>Peter Williams</p>

          <h2>Roman Image Credits</h2>
          <ul>
            <li>
              <p>
                <open-in-new href="https://science.nasa.gov/asset/roman/carina-nebula-complex/">Carina Nebula Complex</open-in-new><br>
                Image: NASA, STScI, Caltech/IPAC; Image Processing: Joseph DePasquale (STScI), Alyssa Pagan (STScI), Robert Hurt (Caltech/IPAC), Dario Fadda (STScI), Maxime Rizzo (NASA-GSFC)
              </p>
            </li>
            <li>
              <p>
                <open-in-new href="https://science.nasa.gov/asset/roman/fornax-a/">Fornax A</open-in-new><br>
                Image: NASA, STScI, Caltech/IPAC; Image Processing: Alyssa Pagan (STScI), Joseph DePasquale (STScI), Robert Hurt (Caltech/IPAC), Dario Fadda (STScI), Maxime Rizzo (NASA-GSFC)
              </p>
            </li>
            <li>
              <p>
                <open-in-new href="https://science.nasa.gov/asset/roman/abell-3128/">Abell 3128</open-in-new><br>
                Image: NASA, Caltech/IPAC, STScI; Image Processing: Robert Hurt (Caltech/IPAC), Alyssa Pagan (STScI), Joseph DePasquale (STScI), Dario Fadda (STScI), Vihang Mehta (Caltech/IPAC), Maxime Rizzo (NASA-GSFC)
              </p>
            </li>
            <li>
              <p>
                <open-in-new href="https://science.nasa.gov/asset/roman/galactic-center/">Galactic Center</open-in-new><br>
                Image: NASA, STScI, Caltech/IPAC; Image Processing: Alyssa Pagan (STScI), Joseph DePasquale (STScI), Robert Hurt (Caltech/IPAC), Dario Fadda (STScI), Maxime Rizzo (NASA-GSFC)
              </p>
            </li>
            <li>
              <p>
                <open-in-new href="https://science.nasa.gov/asset/roman/orion-nebula/">Orion Nebula</open-in-new><br>
                Image: NASA, STScI, Caltech/IPAC; Image Processing: Joseph DePasquale (STScI), Robert Hurt (Caltech/IPAC), Alyssa Pagan (STScI), Dario Fadda (STScI), Maxime Rizzo (NASA-GSFC)
              </p>
            </li>
            <li>
              <p>
                <open-in-new href="https://science.nasa.gov/asset/roman/large-magellanic-cloud/">Large Magellanic Cloud</open-in-new><br>
                Image: NASA, STScI, Caltech/IPAC; Image Processing: Alyssa Pagan (STScI), Joseph DePasquale (STScI), Robert Hurt (Caltech/IPAC), Dario Fadda (STScI), Maxime Rizzo (NASA-GSFC), Rachel Akeson (Caltech/IPAC), Andrea Bellini (STScI)
              </p>
            </li>
          </ul>
        </div>
        <v-spacer class="end-spacer"></v-spacer>
      </v-col>
    </v-row>
    <v-row>
      <v-col>
        <funding-acknowledgement />
      </v-col>
    </v-row>
  </v-container>
</template>

<script setup lang="ts">
import { ref } from "vue";
import { supportsTouchscreen } from "@cosmicds/vue-toolkit";
import OpenInNew from "./OpenInNew.vue";

defineProps<{
  imagesLoaded: boolean[];
}>();

const emit = defineEmits<{
  /** the "Back to Roman's science" link: the parent switches the sheet back */
  "open-science": [];
}>();

const touchscreen = ref(supportsTouchscreen());
</script>

<style scoped lang="less">
// more specific than TabbedSheet's `.tab-page details` margin, which would otherwise win
.credits details.image-credits {
  margin-top: 1.5em;
}

// a collapsible credits list: keep the heading on the same line as the disclosure triangle
.credits summary {
  cursor: pointer;

  h3 {
    display: inline;
  }
}

</style>
