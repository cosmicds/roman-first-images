import type { TourSetup } from "../types";
import { goToView, flyToMainImage, flyThrough, showComparison } from "./tourActions";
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
      setup: async (_step, _oldStep, options) => {
        showComparison(null);
        if (options?.instant ?? false) {
          goToView(tourFText["fullImageStraight"], true);
        } else {
          flyThrough(
            [tourFText["initialPosition"], 0],
            [tourFText["fullImageStraight"], 15],// change to 15
          );
        }
      },
      showSlider: false,
      showLabels: false,
      showOptions: false,
      showRomanView: false,
      showWebbView: false,
      showHubbleView: false,
      disabledButtons: ["controls", "about-image", "info", "images"],
    },
    {
      // pan and zoom, with the gesture hint
      id: "roman-explore",
      title: "",
      text: tourFText["roman-explore"].text,
      showGesture: true,
      setup: async (_step, _oldStep, options) => {
        showComparison(null);
        flyThrough(
          [tourFText["fullImageStraight"], 0],
        );
      },
      showSlider: false,
      showLabels: false,
      showOptions: false,
      showRomanView: false,
      showWebbView: false,
      showHubbleView: false,
      disabledButtons: ["controls", "about-image", "info", "images"],
    },
    {
      // the controls open with Roman outline on so user can guess how many pointings made
      // the image
      id: "roman-fov",
      title: "",
      text: tourFText["roman-fov"].text,
      showGesture: false,
      setup: async (_step, _oldStep, options) => {
        showComparison(null);
        flyThrough(
          [tourFText["fullImageStraight"], 0],
        );
      },
      showSlider: false,
      showLabels: false,
      showOptions: true,
      showRomanView: true,
      disabledButtons: ["controls", "about-image", "info", "images"],
    },
    {
      // Roman over the background sky
      id: "slider",
      title: "",
      text: tourFText["slider"].text,
      setup: async (_step, _oldStep, options) => {
        showComparison(null);
        flyThrough(
          [tourFText["fullImageStraight"], 0],
        );
      },
      showSlider: true,
      showLabels: false,
      showOptions: true,
      showRomanView: false,
      disabledButtons: ["about-image", "info", "images"],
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
      disabledButtons: ["about-image", "info", "images"],
    },
    {
      // the objects
      id: "explore",
      showHouse: true,
      title: "",
      text: tourFText["explore"].text,
      setup: async (_step, _oldStep, options) => {
        showComparison(null);
        flyThrough(
          [tourFText["fullImageStraight"], 0],
        );
      },
      showSlider: true,
      showLabels: true,
      showOptions: false,
      showRomanView: false,
    },
  ];
}
