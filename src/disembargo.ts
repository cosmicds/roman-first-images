/**
 * Allow use to work with either Rubin or embargoed content.
 *
 */
import type { ComparisonKey as EmbargoComparisonKey } from "./embargo/comparisons-embargo";
import type { ComparisonKey as RubinComparisonKey } from "./rubin/comparisons-rubin";

// public Rubin examples
// export const footprints = {};
// export { tourOrder, tourTitles, tourParts, orderedTourNames, tourThumbnails, type TourName } from "./rubin/tourIndex-rubin";
// export { comparisonsWtmlFile } from "./rubin/comparisons-rubin";
// import { comparisons as selectedComparisons } from "./rubin/comparisons-rubin";

// real tours (embargoed)
export { footprints } from "./embargo/footprints/index";
export { tourOrder, tourTitles, tourParts, orderedTourNames, tourThumbnails, type TourName } from "./tourIndex";
export { comparisonsWtmlFile } from "./embargo/comparisons-embargo";
import { comparisons as selectedComparisons } from "./embargo/comparisons-embargo";

/** one comparison image: the full name of its imageset, and names for it (shortName labels the slider) */
export interface Comparison {
  iset: string;
  name: string;
  shortName: string;
  /** the slider's menu lists it by this, in place of shortName: room for more than the label on the slider has */
  menuName?: string;
  /** the width to fit when flying to it, in its place's ZoomLevel units; with it, the view is a box (see View) */
  widthDeg?: number;
}

/** every key either set uses, so the tours of both sets type-check whichever is selected */
export type ComparisonKey = EmbargoComparisonKey | RubinComparisonKey;

/** the selected set's comparisons; the other set's keys are just absent */
export const comparisons: Partial<Record<ComparisonKey, Comparison>> = selectedComparisons;
