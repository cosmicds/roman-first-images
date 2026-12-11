// embargoed through Dec 7 2026 3:30 EDT
import { createTourA } from "./tour/tourA";
import { createTourB } from "./tour/tourB";
import { createTourC } from "./tour/tourC";
import { createTourD } from "./tour/tourD";
import { createTourE } from "./tour/tourE";
import { createTourF } from "./tour/tourF";
import type { TourPart } from "./types";
import { tourAText, tourBText, tourCText, tourDText, tourEText, tourFText } from "./embargo/tourText-embargo";
import { objectsOfInterestA, objectsOfInterestB, objectsOfInterestC, objectsOfInterestD, objectsOfInterestE, objectsOfInterestF } from "./embargo/objectsOfInterest-embargo";
import { imageInfoA, imageInfoB, imageInfoC, imageInfoD, imageInfoE, imageInfoF } from "./embargo/imageInfo-embargo";

export type TourName = 'tourA' | 'tourB' | 'tourC' | 'tourD' | 'tourE' | 'tourF';

export const tourOrder = new Map<TourName, number>([
  ['tourB', 0],
  ['tourA', 1],
  ['tourC', 2],
  ['tourD', 3],
  ['tourE', 4],
  ['tourF', 5],
]);


export const tourTitles = new Map<TourName, string>([
  ["tourA", tourAText["title"]],
  ["tourB", tourBText["title"]],
  ["tourC", tourCText["title"]],
  ["tourD", tourDText["title"]],
  ["tourE", tourEText["title"]],
  ["tourF", tourFText["title"]],
]);

// everything each tour needs, by name
export const tourParts: Record<TourName, TourPart> = {
  tourA: { wtmlFile: "./imageA-embargo.wtml", create: createTourA, objectsOfInterest: objectsOfInterestA, info: imageInfoA, unreleased: true },
  tourB: { wtmlFile: "./imageB-embargo.wtml", create: createTourB, objectsOfInterest: objectsOfInterestB, info: imageInfoB },
  tourC: { wtmlFile: "./imageC-embargo.wtml", create: createTourC, objectsOfInterest: objectsOfInterestC, info: imageInfoC, unreleased: true },
  tourD: { wtmlFile: "./imageD-embargo.wtml", create: createTourD, objectsOfInterest: objectsOfInterestD, info: imageInfoD, unreleased: true },
  tourE: { wtmlFile: "./imageE-embargo.wtml", create: createTourE, objectsOfInterest: objectsOfInterestE, info: imageInfoE, unreleased: true },
  tourF: { wtmlFile: "./imageF-embargo.wtml", create: createTourF, objectsOfInterest: objectsOfInterestF, info: imageInfoF, unreleased: true },
};

// tour names in display order, from tourOrder
export const orderedTourNames: TourName[] = [];
tourOrder.forEach((index, name) => {
  orderedTourNames[index] = name;
});

export const alternateImageAWtml = "./imageA-alternate-embargo.wtml";

import imageA from "./assets/images/imageA.jpg";
import imageB from "./assets/images/imageB.jpg";
import imageC from "./assets/images/imageC.jpg";
import imageD from "./assets/images/imageD.jpg";
import imageE from "./assets/images/imageE.jpg";
import imageF from "./assets/images/imageF.jpg";

const thumbnails: Record<TourName, string> = {
  tourA: imageA,
  tourB: imageB,
  tourC: imageC,
  tourD: imageD,
  tourE: imageE,
  tourF: imageF,
};
export const tourThumbnails = orderedTourNames.map((name) => thumbnails[name]);
