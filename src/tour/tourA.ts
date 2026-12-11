import type { TourSetup } from "../types";
import { goToView, flyToMainImage, flySequence, showComparison } from "./tourActions";
import type { WtmlLoaderReturn } from "../composables/useWtmlLoader";
import { tourAText } from "../embargo/tourText-embargo";
import { featuredImagesetsSetup } from "./utils";


export function createTourA(wtml: WtmlLoaderReturn): TourSetup[] {
  featuredImagesetsSetup(wtml);

  return [
    {
      // opening shot, zoomed in close
      id: "intro",
      title: "",
      text: tourAText["intro"].text,
      setup: async (_oldStep, _newStep, options) => {
        showComparison(null);
        goToView(tourAText["initialPosition"], options?.instant ?? false);
      },
    },
    {
      // slow zoom and pan out to the image center
      id: "zoom-out",
      title: "",
      text: tourAText["zoom-out"].text,
      setup: async (_oldStep, _newStep, options) => {
        const instant = options?.instant ?? false;
        showComparison(null);
        flyToMainImage(wtml, instant ? 0 : 10);
      },
    },
    {
      // zoom back in and pan over to other locations
      id: "zoom-in",
      title: "",
      text: tourAText["zoom-in"].text,
      setup: async (_oldStep, _newStep, options) => {
        if (options?.instant ?? false) {
          goToView(tourAText["initialPosition"], true);
        } else {
          showComparison(null);
          flySequence([tourAText["initialPosition"]], 5);
        }
      },
    },
    {
      // explore
      id: "explore",
      title: "",
      text: tourAText["explore"].text,

      setup: async (_oldStep, _newStep, options) => {
        showComparison(null);
        const instant = options?.instant ?? false;
        flyToMainImage(wtml, instant ? 0 : 5);
      },
    },
    {
      // where to next
      id: "where-next",
      title: "",
      text: tourAText["where-next"].text,

      setup: async () => {
        showComparison(null);
      },
    },
  ];
}
