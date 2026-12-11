import { engineStore } from "@wwtelescope/engine-pinia";
import { WWTControl } from "@wwtelescope/engine";
import { R2D } from "@wwtelescope/astro";
import { gotoView } from "../wwt-hacks";
import type { View } from "../tour/tourActions";

/** a view in a url's ?view=ra,dec,zoom,roll (degrees), or null if it has none or it doesn't parse */
export function parseViewParam(search = window.location.search): View | null {
  const numbers = new URLSearchParams(search).get("view")?.split(",").map(Number) ?? [];
  if (numbers.length !== 4 || !numbers.every(Number.isFinite)) {
    return null;
  }
  const [raDeg, decDeg, zoomDeg, rollDeg] = numbers;
  return { raDeg, decDeg, zoomDeg, rollDeg };
}

/** a link to the camera's view, an image of it, and going to a link's view */
export function useShareView() {
  const store = engineStore();

  /** the view the page was opened at (?view=) */
  const sharedView = parseViewParam();

  /** a link to this page at the camera's view; the page's other parameters are left off */
  function viewUrl(): string {
    const ra = (((store.raRad * R2D) % 360) + 360) % 360;
    const view = [ra.toFixed(5), (store.decRad * R2D).toFixed(5), store.zoomDeg.toPrecision(5), (store.rollRad * R2D).toFixed(2)];
    return `${window.location.origin}${window.location.pathname}?view=${view.join(",")}`;
  }

  function goToSharedView() {
    return sharedView ? gotoView(sharedView, true) : undefined;
  }

  /** the sky as a PNG data url. WWT doesn't keep its drawing buffer, so this renders a frame and reads it straight back */
  function captureImage(): string {
    WWTControl.singleton.renderOneFrame();
    return WWTControl.singleton.canvas.toDataURL("image/png");
  }

  return { sharedView, viewUrl, goToSharedView, captureImage };
}
