import { createApp, type Plugin } from "vue";

import { FundingAcknowledgement, CreditLogos } from "@cosmicds/vue-toolkit";
import RomanFirstLook from "./RomanFirstLook.vue";
import FolderView from "./components/FolderView.vue";
import ExpansionWrapper from "./components/ExpansionWrapper.vue";
import Infobox from "./components/Infobox.vue";
import Scalebar from "./components/Scalebar.vue";
import SplashScreen from "./components/SplashScreen.vue";
import WWTTrackedContent from "./components/WWTTrackedContent.vue";

import vuetify from "./plugins/vuetify";

/* import the toolkit css first so that it can be easily overridden */
import "@cosmicds/vue-toolkit/dist/vue-toolkit.css";
import { FontAwesomeIcon } from "@fortawesome/vue-fontawesome";

import { WWTComponent, wwtPinia } from "@wwtelescope/engine-pinia";

import { library } from "@fortawesome/fontawesome-svg-core";

import { LocalScope } from "@all1ndev/vue-local-scope";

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
  faImage,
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
library.add(faImage);
library.add(faBookOpen);

import hide from "./directives/hide";
import focusToggle from "./directives/focusToggle";
import focusGrab from "./directives/focusGrab";

createApp(RomanFirstLook, {
  wwtNamespace: "romans-first-images",
})
  // Plugins
  .use(wwtPinia as unknown as Plugin<[]>)
  .use(vuetify)

  .component("WorldWideTelescope", WWTComponent)
  .component("font-awesome-icon", FontAwesomeIcon)
  .component("funding-acknowledgement", FundingAcknowledgement)
  .component("credit-logos", CreditLogos)
  .component("splash-screen", SplashScreen)
  .component("folder-view", FolderView)
  .component("expansion-wrapper", ExpansionWrapper)
  .component("infobox", Infobox)
  .component("wwt-tracked-content", WWTTrackedContent)
  .component("scalebar", Scalebar)
  .component('local-scope', LocalScope)

  // Directives
  .directive("hide", hide)
  .directive("focus-toggle", focusToggle)
  .directive("focus-grab", focusGrab)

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
