import type { TourSetup } from "../types";
import { goToView, flyToMainImage, showComparison } from "./tourActions";
import type { WtmlLoaderReturn } from "../composables/useWtmlLoader";
import { tourFText } from "../embargo/tourText-embargo";
import { featuredImagesetsSetup } from "./utils";


// The steps follow the Carina tour's (tourB.ts): the view, then the controls one at a time (panning and zooming, the
// Roman outline, the opacity slider, a comparison, the slider's pickers), then the objects. Unlike Carina's, no buttons
// are disabled: the intro points to the Carina tour, by the Pick Image button
export function createTourF(wtml: WtmlLoaderReturn): TourSetup[] {
  featuredImagesetsSetup(wtml);

  return [
    {
      // opening shot, zoomed in close
      id: "intro",
      title: "",
      text: tourFText["intro"].text,
      setup: async () => {
        showComparison(null);
        goToView(tourFText["initialPosition"]);
      },
      showSlider: false,
      showLabels: false,
      showOptions: false,
      showRomanView: false,
    },
    {
      // slow zoom and pan out to the image center
      id: "zoom-out",
      title: "",
      text: tourFText["zoom-out"].text,
      setup: async (_step, _oldStep, options) => {
        showComparison(null);
        flyToMainImage(wtml, options?.instant ? 0 : 10);
      },
      showSlider: false,
      showLabels: false,
      showOptions: false,
      showRomanView: false,
    },
    {
      // pan and zoom, with the gesture hint
      id: "roman-explore",
      title: "",
      text: tourFText["roman-explore"].text,
      showGesture: true,
      setup: async (_step, _oldStep, options) => {
        showComparison(null);
        flyToMainImage(wtml, options?.instant ? 0 : 2);
      },
      showSlider: false,
      showLabels: false,
      showOptions: false,
      showRomanView: false,
    },
    {
      // the controls open, for the visitor to turn on Roman's outline themselves and guess how many pointings made
      // the image: so the outline starts off (Carina's turns it on)
      id: "roman-fov",
      title: "",
      text: tourFText["roman-fov"].text,
      showGesture: false,
      setup: async (_step, _oldStep, options) => {
        showComparison(null);
        flyToMainImage(wtml, options?.instant ? 0 : 2);
      },
      showSlider: false,
      showLabels: false,
      showOptions: true,
      showRomanView: false,
    },
    {
      // Roman over the background sky
      id: "slider",
      title: "",
      text: tourFText["slider"].text,
      setup: async (_step, _oldStep, options) => {
        showComparison(null);
        flyToMainImage(wtml, options?.instant ? 0 : 2);
      },
      showSlider: true,
      showLabels: false,
      showOptions: true,
      showRomanView: false,
    },
    {
      // Sagittarius A*'s other telescopes, with the slider's pickers open to show how to switch between them
      id: "compare",
      title: "",
      text: tourFText["compare"].text,
      openSliderPickers: true,
      // in wavelength order, longest first
      comparisons: ["tourF-zoom-radio", "tourF-zoom-webb", "tourF-zoom-hst", "tourF-zoom-xray"],
      setup: async (_step, _oldStep, options) => {
        showComparison("tourF-zoom-hst", true);
        goToView(tourFText["sgrAPosition"], options?.instant ?? false);
      },
      showSlider: true,
      showLabels: false,
      showOptions: false,
      showRomanView: false,
    },
    {
      // the objects
      id: "explore",
      // the house, as "Back to Tour View": back here after wandering off to the objects
      showHouse: true,
      title: "",
      text: tourFText["explore"].text,
      setup: async (_step, _oldStep, options) => {
        showComparison(null);
        flyToMainImage(wtml, options?.instant ? 0 : 5);
      },
      showSlider: true,
      showLabels: true,
      showOptions: false,
      showRomanView: false,
    },
  ];
}
