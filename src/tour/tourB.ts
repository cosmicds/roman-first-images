import type { TourSetup } from "../types";
import { goToView, showComparison, flyThrough, flyToAndFadeComparison } from "./tourActions";
import type { WtmlLoaderReturn } from "../composables/useWtmlLoader";
import { tourBText } from "../embargo/tourText-embargo";
import { featuredImagesetsSetup } from "./utils";
import { hubbleB, jwstB } from "@/footprintObjects";


export function createTourB(wtml: WtmlLoaderReturn): TourSetup[] {
  featuredImagesetsSetup(wtml);

  return [
    {
      // Start moving camera right away
      id: "intro",
      title: "",
      text: tourBText["intro"].text,
      setup: async (_step, _oldStep, options) => {
        showComparison(null);
        hubbleB.show=false;
        jwstB.show=false;
        if (options?.instant ?? false) {
          goToView(tourBText["hubbleWebbZoomPosition"], true);
        } else {
          flyThrough(
            [tourBText["initialPosition"], 0],
            [tourBText["hubbleWebbZoomPosition"], 15],// change to 15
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
      // Zoom in to famous image region
      id: "famousImage",
      title: "",
      text: tourBText["famousImage"].text,
      setup: async () => {
        showComparison(null);
        goToView(tourBText["hubbleWebbZoomPosition"], true);
        hubbleB.show=true;
        jwstB.show=true;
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
      // slow zoom and pan out to the image center
      id: "zoom-out",
      title: "",
      text: tourBText["zoom-out"].text,
      setup: async (_oldStep, _newStep, options) => {
        showComparison(null);
        hubbleB.show=false;
        jwstB.show=false;
        if (options?.instant ?? false) {
          goToView(tourBText["fullImageStraight"], true);
        } else {
          flyThrough(
            [tourBText["fullImageIPRotation"], 10], // change to 10
            [tourBText["fullImageStraight"], { pan: 2 , roll: 3 }],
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
      id: "roman-explore",
      title: "",
      text: tourBText["roman-explore"].text,
      showGesture: true,
      setup: async () => {
        showComparison(null);
        hubbleB.show=false;
        jwstB.show=false;
        // goToView(tourBText["fullImage"], false, { zoom: 5, pan: 3, roll: 4 });
        flyThrough(
          [tourBText["fullImageStraight"], 0],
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
      id: "roman-fov",
      title: "",
      text: tourBText["roman-fov"].text,
      showGesture: false,
      setup: async () => {
        showComparison(null);
        hubbleB.show=false;
        jwstB.show=false;
        // goToView(tourBText["fullImage"], false, { zoom: 5, pan: 3, roll: 4 });
        flyThrough(
          [tourBText["fullImageStraight"], 0],
        );
      },
      showLabels: false,
      showOptions: true,
      showRomanView: true,
      disabledButtons: ["about-image", "info", "images"],
    },
    {
      id: "slider",
      title: "",
      text: tourBText["slider"].text,
      setup: async () => {
        showComparison(null);
        hubbleB.show=false;
        jwstB.show=false;
        // goToView(tourBText["fullImage"], false, { zoom: 5, pan: 3, roll: 4 });
        flyThrough(
          [tourBText["fullImageStraight"], 0],
        );
      },
      showOptions: true,
      showSlider: true,
      showRomanView: false,
      showHubbleView: false,
      showWebbView: false,
      disabledButtons: ["about-image", "info", "images"],
    },
    {
      // zoom back in and pan over to other locations
      id: "hubble-slide",
      title: "",
      text: tourBText["hubble-slide"].text,
      comparisons: ["tourB-1-hst"],
      setup: async (_step, _oldStep, options) => {
        const instant = options?.instant ?? false;
        flyToAndFadeComparison("tourB-1-hst", instant ? 0 : 5);
        // goToView(tourBText["hubblePosition"]);
      },
      showOptions: false,
      showSlider: true,
      showRomanView: false,
      showHubbleView: false,
      showWebbView: false,
      showLabels: false,
      sliderLeft: ["roman"],
      sliderRight: ["tourB-1-hst"],
      disabledButtons: ["about-image", "info", "images"],
    },
    {
      // compare with other telescopes
      openSliderPickers: true,
      title: "",
      id: "compare",
      text: tourBText["compare"].text,

      // in wavelength order, longest first
      comparisons: ["tourB-1-jwst", "tourB-1-hst"],

      setup: async (_oldStep, _newStep, options) => {
        showComparison("tourB-1-hst", true);
        goToView(tourBText["hubbleWebbZoomPosition"], options?.instant ?? false);
      },
      showOptions: false,
      showSlider: true,
      showRomanView: false,
      showHubbleView: false,
      showWebbView: false,
      showLabels: false,
      disabledButtons: ["about-image", "info", "images"],
    },
    {
      id: "objects",
      // the house, as "Back to Tour View": back here after wandering off to the objects
      showHouse: true,
      title: "",
      text: tourBText["objects"].text,
      setup: async () => {
        showComparison(null);
        hubbleB.show=false;
        jwstB.show=false;
        // goToView(tourBText["fullImage"], false, { zoom: 5, pan: 3, roll: 4 });
        flyThrough(
          [tourBText["fullImageStraight"], 0],
        );
      },
      showOptions: false,
      showSlider: true,
      showRomanView: false,
      showHubbleView: false,
      showWebbView: false,
      showLabels: true,
      disabledButtons: ["about-image", "info", "images"],
    },

    {
      // where to next
      id: "where-next",
      title: "",
      text: tourBText["where-next"].text,

      setup: async () => {
        showComparison(null);
      },
      showOptions: false,
      showSlider: true,
      showRomanView: false,
      showHubbleView: false,
      showWebbView: false,
      showLabels: true,
    },
    {
      // where to next
      id: "last-slide",
      title: "",
      text: tourBText["last-slide"].text,

      setup: async () => {
        showComparison(null);
      },
      showOptions: false,
      showSlider: true,
      showRomanView: false,
      showHubbleView: false,
      showWebbView: false,
      showLabels: true,
      showHouseAndShare: true,
    },
  ];
}
