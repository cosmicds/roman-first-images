import { ref, watch } from "vue";
import { engineStore } from "@wwtelescope/engine-pinia";
import { ImageSetLayer, WWTControl } from "@wwtelescope/engine";
import { D2R, R2D } from "@wwtelescope/astro";
import type { WtmlLoaderReturn } from "../composables/useWtmlLoader";
import { comparisons, type ComparisonKey } from "../disembargo";
import { copyPlace, viewForOrientation } from "../wwt-hacks";

export function fadeInLayer(layer: ImageSetLayer, duration = 1) {
  const startOpacity = layer.get_opacity();
  const dtMs = duration * 1000;

  const startTime = performance.now();


  // requestAnimationFrame loop to fade in the layer
  const fadeLoop = (time: number) => {
    const fraction = (time - startTime) / dtMs ;
    // lerp
    const newOpacity = startOpacity + (1 - startOpacity) * fraction;
    layer.set_opacity(newOpacity);
    if (fraction < 1) {
      requestAnimationFrame(fadeLoop);
    } else {
      layer.set_opacity(1);
    }
  };
  fadeLoop(startTime);

}
// show just these layers, lowest first
export function showImagesets(wtml: WtmlLoaderReturn, ...indices: number[]) {
  wtml.imagesetLayers.forEach((layer, index) => {
    layer.set_enabled(indices.includes(index));
    layer.set_opacity(1);
  });
}

interface ImagesetView {
  zoom: number; // vertical field of view, degrees
  roll?: number | "imageset";
  ra?: number;
  dec?: number;
  instant?: boolean;
  duration?: number;
}

export function goToImageset(
  wtml: WtmlLoaderReturn,
  index: number,
  view: ImagesetView,
) {
  const store = engineStore();
  const imageset = wtml.imagesets[index];
  if (!imageset) {
    return;
  }
  const rollDeg =
    view.roll === "imageset" ? imageset.get_rotation() : (view.roll ?? 0);
  store.gotoRADecZoom({
    raRad: (view.ra ?? imageset.get_centerX()) * D2R,
    decRad: (view.dec ?? imageset.get_centerY()) * D2R,
    zoomDeg: view.zoom * 6,
    rollRad: rollDeg * D2R,
    instant: view.instant ?? true,
    duration: view.duration,
  });
}

/** a labelled point on the sky, in degrees */
export interface ObjectOfInterest {
  id?: string;
  name: string;
  /** where to look at it, roll included */
  view: View;
  description: string;
  /** comparison keys (see comparisons.ts) for this object */
  comparisons?: ComparisonKey | ComparisonKey[];
  radius?: number;
  /** where its label sits around it, in degrees on the screen counter-clockwise from the right (0 right, 90 above,
   *  180 left, -90 below). Default -30, below right */
  labelTheta?: number;
  /** how far its label's anchor sits from it, in sky degrees: the same units as radius, so radius puts it on the
   *  region circle. Default 0.625 × radius (inside the circle), or 0.625 × zoomDeg / 12 without one */
  labelRadius?: number;
  startOnRoman?: boolean;
  /** a card made for a comparison picked from the menu that no object lists (RomanFirstLook's pickComparison): its
   *  name as the title, its credit, and no description */
  comparisonOnly?: boolean;
}

// the comparisons wtml, loaded once by the app; comparisons are found in it by key
let comparisonsWtml: WtmlLoaderReturn | null = null;

export function setComparisonsWtml(wtml: WtmlLoaderReturn) {
  comparisonsWtml = wtml;
}

function comparisonLayer(key: ComparisonKey | null) {
  if (key === null || comparisonsWtml === null) {
    return undefined;
  }
  // getImagesetByName matches any imageset whose name contains this one, so iset must be the full name
  const comparison = comparisons[key];
  if (comparison === undefined) {
    console.warn(`Unknown comparison key: ${key}`);
    return undefined;
  }
  const imageset = WWTControl.singleton.getImagesetByName(comparison.iset);
  if (imageset === null) {
    console.warn(`No loaded imageset for comparison ${key}`);
    return undefined;
  }
  return comparisonsWtml.imagesetLayers.find((layer) => layer.get_imageSet()?.get_url() === imageset.get_url());
}

/** the comparison's place in the comparisons wtml, for its thumbnail and position */
export function comparisonPlace(key: ComparisonKey) {
  const layer = comparisonLayer(key);
  return layer ? comparisonsWtml?.getPlaceForImagesetLayer(layer) : undefined;
}

/** the comparison's description from the comparisons wtml, "" if it has none */
export function comparisonDescription(key: ComparisonKey) {
  return comparisonPlace(key)?.htmlDescription ?? "";
}

// only one comparison is shown over the main image at a time
export const shownComparison = ref<ComparisonKey | null>(null);
export const comparisonOpacity = ref(0);
let fadeId = 0;

watch([shownComparison, comparisonOpacity], ([key, opacity]) => {
  comparisonLayer(key)?.set_opacity(opacity);
});

/** put this comparison over the main image (faded out unless visible), and take down whichever was there */
export function showComparison(key: ComparisonKey | null, visible = false) {
  fadeId += 1;
  comparisonLayer(shownComparison.value)?.set_opacity(0);
  comparisonOpacity.value = Number(visible);
  shownComparison.value = key;
  // set here too: when key and opacity are what they already were (the same comparison again), the watcher doesn't
  // run, and the layer would stay at the 0 just set above
  comparisonLayer(key)?.set_opacity(comparisonOpacity.value);
}

/** fade to the comparison (to = true) or from it back to the main image (to = false) */
export function fadeComparison(key: ComparisonKey, to: boolean, duration = 1) {
  if (shownComparison.value !== key) {
    showComparison(key);
  }
  fadeId += 1;
  const id = fadeId;
  const startOpacity = comparisonOpacity.value;
  const endOpacity = Number(to);
  const dtMs = duration * 1000;
  const startTime = performance.now();

  return new Promise<void>((resolve) => {
    const fadeLoop = (time: number) => {
      if (id !== fadeId) {
        resolve();
        return;
      }
      const fraction = Math.min((time - startTime) / dtMs, 1);
      comparisonOpacity.value = startOpacity + (endOpacity - startOpacity) * fraction;
      if (fraction < 1) {
        requestAnimationFrame(fadeLoop);
      } else {
        resolve();
      }
    };
    fadeLoop(startTime);
  });
}

/** a camera view, in the same shape getView() returns */
export interface View {
  raDeg: number;
  decDeg: number;
  zoomDeg: number;
  rollDeg: number;
  widthDeg?: number;
  // the zoom to use on a portrait screen instead of fitting widthDeg (see zoomLevelForView); getView() logs it on a
  // portrait window. For a different center or roll in portrait too, this could become `portrait?: Partial<View>`
  portraitZoomDeg?: number;
}

/**
 * Seconds for each stage of a staged move. A stage left out uses WWT's own timing; 0 makes it instant.
 * Zooming out goes zoom, pan, roll; zooming in goes roll, pan, zoom.
 */
export interface StageDurations {
  zoom?: number;
  pan?: number;
  roll?: number;
}

/** one WWT move; resolves true once the camera arrives, false if another move took over first */
function moveCamera(view: View, instant: boolean, duration?: number): Promise<boolean> {
  const store = engineStore();
  return store
    .gotoRADecZoom({
      raRad: view.raDeg * D2R,
      decRad: view.decDeg * D2R,
      zoomDeg: view.zoomDeg,
      rollRad: view.rollDeg === undefined ? undefined : view.rollDeg * D2R,
      instant,
      duration,
    })
    .then(
      () => true,
      (error) => {
        // "superseded": another move took over; "cancelled": the visitor dragged the sky (cancelMove in RomanFirstLook.vue)
        if (error !== "superseded" && error !== "cancelled") {
          console.error(error);
        }
        return false;
      },
    );
}

// below this (degrees), a stage counts as changing nothing and is skipped rather than run as a pause
const SAME_VIEW_TOLERANCE = 1e-6;

function sameView(a: View, b: View) {
  return (
    Math.abs(a.raDeg - b.raDeg) < SAME_VIEW_TOLERANCE &&
    Math.abs(a.decDeg - b.decDeg) < SAME_VIEW_TOLERANCE &&
    Math.abs(a.zoomDeg - b.zoomDeg) < SAME_VIEW_TOLERANCE &&
    Math.abs(a.rollDeg - b.rollDeg) < SAME_VIEW_TOLERANCE
  );
}

/**
 * Move one thing at a time: zooming out goes zoom, pan, roll, and zooming in goes roll, pan, zoom,
 * so the pan always happens at the wider of the two zooms.
 * Each stage is an ordinary WWT move, and WWT zooms out mid-flight on a long pan:
 * a pan farther than about the wider field of view will still dip out and back in.
 */
async function stagedMove(view: View, durations: StageDurations): Promise<boolean> {
  const store = engineStore();
  let at: View = {
    raDeg: store.raRad * R2D,
    decDeg: store.decRad * R2D,
    zoomDeg: store.zoomDeg,
    rollDeg: store.rollRad * R2D,
  };
  const stages: [keyof StageDurations, Partial<View>][] = [
    ["zoom", { zoomDeg: view.zoomDeg }],
    ["pan", { raDeg: view.raDeg, decDeg: view.decDeg }],
    ["roll", { rollDeg: view.rollDeg }],
  ];
  if (view.zoomDeg <= at.zoomDeg) {
    stages.reverse();
  }
  for (const [stage, change] of stages) {
    const next = { ...at, ...change };
    if (!sameView(at, next)) {
      const duration = durations[stage];
      if (!(await moveCamera(next, duration === 0, duration))) {
        return false;
      }
    }
    at = next;
  }
  return true;
}

/**
 * Resolves true once the camera arrives, false if another move took over first.
 * Pass StageDurations instead of a number to move in stages (see StageDurations); an instant move ignores them.
 */
export function goToView(view: View, instant = true, duration?: number | StageDurations): Promise<boolean> {
  view = viewForOrientation(view);
  if (typeof duration === "object") {
    return instant ? moveCamera(view, true) : stagedMove(view, duration);
  }
  return moveCamera(view, instant, duration);
}

export function flyToView(view: View, duration: number | StageDurations) {
  return goToView(view, duration === 0, duration);
}

/**
 * Fly each [view, duration] leg in order; duration is seconds or StageDurations.
 * Stops at the first leg another move takes over (e.g. the user clicks Next), so a step's
 * remaining legs never drag the camera away from the step after it.
 * Resolves true if every leg arrived.
 */
export async function flyThrough(...legs: [View, number | StageDurations][]): Promise<boolean> {
  for (const [view, duration] of legs) {
    if (!(await flyToView(view, duration))) {
      return false;
    }
  }
  return true;
}

/** fly through the views in order, all with the same duration, stopping if another move takes over */
export function flySequence(views: View[], duration: number) {
  return flyThrough(...views.map((view): [View, number] => [view, duration]));
}

// each main image's portrait framing (widthDeg in ZoomLevel units, portraitZoomDeg), from its tour's ImageInfo
// (set in RomanFirstLook), used by flyToMainImage and gotoMainImage the same way a view's are (see zoomLevelForView)
export type MainImageFit = Pick<View, "widthDeg" | "portraitZoomDeg">;
const mainImageFits = new Map<WtmlLoaderReturn, MainImageFit>();

export function setMainImageFit(wtml: WtmlLoaderReturn, fit: MainImageFit) {
  mainImageFits.set(wtml, fit);
}

export function mainImageFit(wtml: WtmlLoaderReturn): MainImageFit {
  return mainImageFits.get(wtml) ?? {};
}

export function flyToMainImage(wtml: WtmlLoaderReturn, duration: number) {
  const place = wtml.place;
  if (!place) {
    return Promise.resolve(false);
  }
  return flyToView(
    {
      raDeg: place.get_RA() * 15,
      decDeg: place.get_dec(),
      zoomDeg: place.get_zoomLevel() * 1.0,
      rollDeg: place.get_camParams().rotation * R2D,
      ...mainImageFit(wtml),
    },
    duration,
  );
}

/** where to look at the comparison: its place in the comparisons wtml, framed by its widthDeg; null before it's loaded */
export function comparisonView(key: ComparisonKey): View | null {
  const _place = comparisonPlace(key);
  if (!_place) {
    return null;
  }

  const place = copyPlace(_place);

  return {
    raDeg: place.get_RA() * 15,
    decDeg: place.get_dec(),
    zoomDeg: place.get_zoomLevel(),
    rollDeg: place.get_camParams().rotation * R2D,
    widthDeg: comparisons[key]?.widthDeg,
  };
}

export function flyToComparison(key: ComparisonKey, duration: number) {
  const view = comparisonView(key);
  return view ? flyToView(view, duration) : Promise.resolve(false);
}

/** put the comparison up with Roman showing, fly to it, then fade it in */
export async function flyToAndFadeComparison(key: ComparisonKey, duration: number) {
  showComparison(key);
  if (await flyToComparison(key, duration)) {
    await fadeComparison(key, true);
  }
}
