import { createApp } from "vue";

import RomanFirstLook from "./RomanFirstLook.vue";
import SplashScreen from "./components/SplashScreen.vue";

import vuetify from "./plugins/vuetify";

import { CreditLogos } from "@cosmicds/vue-toolkit";

import { FontAwesomeIcon } from "@fortawesome/vue-fontawesome";
import { library } from "@fortawesome/fontawesome-svg-core";

import {
  faBookOpen,
  faChevronDown,
  faChevronUp,
  faCompress,
  faExpand,
  faInfo,
  faSliders,
  faTimes,
  faVideo,
  faQuestion,
  faShareNodes,
  faLightbulb,
  faSignsPost,
  faHouse,
  faXmark,
  faImages,
} from "@fortawesome/free-solid-svg-icons";

library.add(faChevronDown);
library.add(faChevronUp);
library.add(faCompress);
library.add(faExpand);
library.add(faInfo);
library.add(faSliders);
library.add(faTimes);
library.add(faVideo);
library.add(faQuestion);
library.add(faShareNodes);
library.add(faLightbulb);
library.add(faSignsPost);
library.add(faHouse);
library.add(faXmark);
library.add(faImages);
library.add(faBookOpen);


createApp(RomanFirstLook, {
  wwtNamespace: "romans-first-images",
})
  // Plugins
  .use(vuetify)

  .component("font-awesome-icon", FontAwesomeIcon)
  .component("credit-logos", CreditLogos)
  .component("splash-screen", SplashScreen)

  // Mount
  .mount("#app-mount");

// https://david-gilbertson.medium.com/removing-that-ugly-focus-ring-and-keeping-it-too-6c8727fefcd2
// apparently quite the old problem.
window.addEventListener(
  "keydown",
  (e) => {
    // text inputs always match :focus-visible, so track tab navigation ourselves
    if (e.key === "Tab") document.documentElement.dataset.focusSource = "keyboard";
  },
  true,
);
window.addEventListener(
  "pointerdown",
  () => {
    document.documentElement.dataset.focusSource = "pointer";
  },
  true,
);
