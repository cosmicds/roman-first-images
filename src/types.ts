import { Folder, type Place } from "@wwtelescope/engine";
import type { BaseTourStepContent, BaseTourStepOptions } from "./composables/useTour";
import type { ObjectOfInterest, View } from "./tour/tourActions";
import type { ComparisonKey } from "./disembargo";
import type { WtmlLoaderReturn } from "./composables/useWtmlLoader";

export interface FolderViewProps {
  rootFolder: Folder;
  flexDirection: "row" | "column";
  gap?: string;
  backgroundColor?: string;
  thumbnailColor?: string;
  highlightColor?: string;
  textColor?: string;
  startExpanded?: boolean;
}

export type ItemSelectionType = "click" | "dblclick" | "keyup" | "folder";

export type Prettify<T> = {
  [K in keyof T]: T[K];
} & {};

// eslint-disable-next-line @typescript-eslint/no-empty-object-type
export interface TourStepOptions extends BaseTourStepOptions {}

/** the dock's buttons (the desktop column has the same ones): Tour, Controls, About this image (the lightbulb),
 *  Information (the "i") and Pick an image */
export type DockButton = "tour" | "controls" | "about-image" | "info" | "images";

/** what the slider's left picker (underneath) can show: the all-sky background, or Roman */
export type SliderLeftChoice = "all-sky" | "roman";
/** what the slider's right picker (fading in on top) can show: Roman, or a comparison */
export type SliderRightChoice = "roman" | ComparisonKey;

export interface TourSetup extends BaseTourStepContent<TourStepOptions> {
  /** comparison keys (see comparisons.ts) this step offers, in the slider's right picker (unless sliderRight says) */
  comparisons?: ComparisonKey[];
  /**
   * the slider's left picker's choices, in order; it starts on the first. Default: All-Sky and Roman, starting on
   * Roman if the right starts on a comparison, otherwise All-Sky
   */
  sliderLeft?: SliderLeftChoice[];
  /**
   * the slider's right picker's choices, in order; it starts on the first (a comparison faded out, so the view
   * doesn't change until the slider moves). Default: Roman and the step's comparisons, starting on the first comparison
   */
  sliderRight?: SliderRightChoice[];
  /** open both of the slider's pickers as this step starts, to show what they do; each stays open until it's used */
  openSliderPickers?: boolean;
  /** buttons to disable (greyed out, can't be pressed) while this step is up, in the dock on phones and tablets and
   *  the button column on desktop. Default: none, all active */
  disabledButtons?: DockButton[];
  /** show the splash gesture (the "drag/zoom" hint) while this step is up */
  showGesture?: boolean;
  /** show labels for Objects of interest on this step */
  showLabels?: boolean;
  /** show opacity slider on this step. */
  showSlider?: boolean;
  /** open (true) or close (false) the controls box (the "View controls" panel) as this step starts */
  showOptions?: boolean;
  /** show or hide each telescope's field of view, as the controls box's "Roman View", "Webb View" and
   * "Hubble View" checkboxes do, as this step starts */
  showRomanView?: boolean;
  showWebbView?: boolean;
  showHubbleView?: boolean;
}

/** everything one tour needs */
export interface TourPart {
  wtmlFile: string;
  create: (wtml: WtmlLoaderReturn) => TourSetup[];
  objectsOfInterest: ObjectOfInterest[];
  /** the Tell Me More write-up for this tour's image */
  info?: ImageInfo;
  /** not released yet: its tour is only its intro and where-next steps (its image and objects are all there) */
  unreleased?: boolean;
}

/** one tour step's text */
export interface TourStepText {
  "text": string[];
}

/**
 * A tour's title, plus whatever named positions (View) and step text (TourStepText) that tour uses.
 * Only the title is required, so each tour has its own set of keys.
 * Declare a tour's text with `= { ... } satisfies TourText`, not `: TourText = { ... }`:
 * that keeps the tour's own keys, so a key the tour doesn't define is a type error where it's used.
 */
export interface TourText {
  "title": string;
  [key: string]: string | View | TourStepText;
}

/** what Tell Me More shows for one tour's image, beside the description from its wtml */
export interface ImageInfo {
  /** comparison keys (see comparisons.ts) offered in Tell Me More */
  comparisons?: ComparisonKey[];
  // the image's real width in degrees, to fit it on a portrait screen (RomanFirstLook converts it to ZoomLevel units)
  widthDeg?: number;
  // a manual zoom for the whole image on a portrait screen, used instead of fitting widthDeg
  portraitZoomDeg?: number;
}

/** one comparison as Tell Me More shows it */
export interface ComparisonOption {
  key: ComparisonKey;
  name: string;
  shortName: string;
  /** its place in the comparisons wtml, for the thumbnail */
  place?: Place;
  description: string;
}
