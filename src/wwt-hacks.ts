/* eslint-disable indent */
/* eslint-disable @typescript-eslint/consistent-generic-constructors */
/* eslint-disable no-var */
import { Place, CameraParameters, RenderContext, Tile, WWTControl } from "@wwtelescope/engine";
import { Classification, ImageSetType, SolarSystemObjects } from "@wwtelescope/engine-types";
import { engineStore } from "@wwtelescope/engine-pinia";
import { D2R, R2D, distance } from "@wwtelescope/astro";
import type { MainImageFit, ObjectOfInterest, View } from "./tour/tourActions";

declare global {
  interface Window {
    getView: typeof getView;
    getCenter: typeof getView;
    gotoView: typeof gotoView;
    setupMouseListener: typeof setupMouseListener;
  }
}

/** a view in a WTML Place's units: RA in hours, as its RA; roll in radians, as its Rotation */
export interface WtmlView {
  raHour: number;
  decDeg: number;
  zoomDeg: number;
  rollRad: number;
}

/**
 * The current WWT view. Run getView() in the browser console: it logs a "view", in degrees, ready to paste into an
 * object of interest. getView(true) gives it in a WTML Place's units instead (WtmlView): RA in hours and roll in
 * radians.
 */
export function getView(wtml?: false): View;
export function getView(wtml: true): WtmlView;
export function getView(wtml = false): View | WtmlView {
  const store = engineStore();
  const { width, height } = WWTControl.singleton.renderContext;
  // RA comes back in hours (-12 to 12), Dec in degrees
  const point = WWTControl.singleton.getCoordinatesForScreenPoint(width / 2, height / 2);
  if (wtml) {
    const view: WtmlView = {
      raHour: (point.x + 24) % 24,
      decDeg: point.y,
      zoomDeg: store.zoomDeg,
      rollRad: store.rollRad,
    };
    console.log(`"view": { "raHour": ${view.raHour}, "decDeg": ${view.decDeg}, "zoomDeg": ${view.zoomDeg}, "rollRad": ${view.rollRad} },`);
    return view;
  }
  const view: View = {
    raDeg: (point.x * 15 + 360) % 360,
    decDeg: point.y,
    zoomDeg: store.zoomDeg,
    rollDeg: store.rollRad * R2D,
    // the screen's width, so the view is the box on screen now
    widthDeg: (store.zoomDeg * width) / height,
  };
  console.log(`"view": { "raDeg": ${view.raDeg}, "decDeg": ${view.decDeg}, "zoomDeg": ${view.zoomDeg} / 0.9, "rollDeg": ${view.rollDeg}, "widthDeg": ${view.widthDeg} / 0.9 },`);
  // on a portrait screen (the same test as zoomLevelForView), this is the zoom to paste into a view's or an ImageInfo's portraitZoomDeg
  if (width <= height) {
    console.log(`"portraitZoomDeg": ${view.zoomDeg},`);
  }
  return view;
}

export async function gotoView(view: View, instant=true) {
  const store = engineStore();
  return store.gotoRADecZoom({ instant, raRad: view.raDeg * D2R, decRad: view.decDeg * D2R, zoomDeg: view.zoomDeg, rollRad: view.rollDeg * D2R });
}

export function getMouseCoordinates(event: MouseEvent) {
  const store = engineStore();
  return store.findCoordinatesForScreenPoint({ x: event.offsetX, y: event.offsetY });
}

function showMouseCoordinates(event: MouseEvent) {
  const coords = getMouseCoordinates(event);
  if (coords === null) return;
  console.log([coords.x, coords.y]);
}

function setupMouseListener() {
  window.addEventListener("mousedown", showMouseCoordinates);
}

window.getView = getView;
window.getCenter = getView;
window.gotoView = gotoView;
window.setupMouseListener = setupMouseListener;

interface Place2 extends Place {
  createCameraParams(
    name: string,
    camParams: CameraParameters,
    classification: Classification,
    constellation: string,
    type: ImageSetType,
    target: SolarSystemObjects,
  ): Place;
}

export function copyPlace(originalPlace: Place): Place {
  // Create a new Place object using the original's properties
  const copiedPlace = (Place as unknown as Place2).createCameraParams(
    originalPlace.get_name(),
    originalPlace.get_camParams().copy(), // Copy camera parameters
    originalPlace.get_classification(),
    originalPlace.get_constellation(),
    originalPlace.get_type(), // Ensure get_type is called correctly
    originalPlace.get_target(), // Ensure get_target is called correctly
  );

  // Copy additional properties
  copiedPlace.set_zoomLevel(originalPlace.get_zoomLevel());
  copiedPlace.set_studyImageset(originalPlace.get_studyImageset());
  copiedPlace.set_backgroundImageset(originalPlace.get_backgroundImageset());
  copiedPlace.set_annotation(originalPlace.get_annotation());
  copiedPlace.set_magnitude(originalPlace.get_magnitude());
  copiedPlace.set_distance(originalPlace.get_distance());
  copiedPlace.set_lat(originalPlace.get_lat());
  copiedPlace.set_lng(originalPlace.get_lng());
  copiedPlace.set_opacity(originalPlace.get_opacity());

  return copiedPlace;
}

const featuredImagesets: Set<string> = new Set();

export function addFeaturedImageset(name: string) {
  console.log(`Adding ${name} to featured imagesets`);
  featuredImagesets.add(name);
}

export function isTileBigEnough(this: Tile, renderContext: RenderContext, levelsDeeper=1) {
  if (this.level > 1) {
    // Test for tile scale in view.
    var wvp = renderContext.WVP;
    wvp._transformTo(this.topLeft, this._topLeftScreen);
    wvp._transformTo(this.bottomRight, this._bottomRightScreen);
    wvp._transformTo(this.topRight, this._topRightScreen);
    wvp._transformTo(this.bottomLeft, this._bottomLeftScreen);
    var top = this._topLeftScreen;
    top.subtract(this._topRightScreen);
    var topLength = top.length();
    var bottom = this._bottomLeftScreen;
    bottom.subtract(this._bottomRightScreen);
    var bottomLength = bottom.length();
    var left = this._bottomLeftScreen;
    left.subtract(this._topLeftScreen);
    var leftLength = left.length();
    var right = this._bottomRightScreen;
    right.subtract(this._topRightScreen);
    var rightLength = right.length();
    var lengthMax = Math.max(Math.max(rightLength, leftLength), Math.max(bottomLength, topLength));
    if (featuredImagesets.has(this.dataset.get_name())) {
      lengthMax *= (Math.pow(2, levelsDeeper));
    }
    if (lengthMax < 300) {  // was 220
        return false;
    }
    else {
        Tile.deepestLevel = (this.level > Tile.deepestLevel) ? this.level : Tile.deepestLevel;
    }
  }
  return true;
}

interface SlewMover {
  _complete: boolean;
  _to: CameraParameters;
  _toTargetTime: number;
  // WWT's own method name
  // eslint-disable-next-line @typescript-eslint/naming-convention
  get_currentPosition(): CameraParameters;
}

/**
 * WWT's slew (ViewMoverSlew, engine 7.41) can put NaN into the camera for a frame. Its last phase, the zoom back
 * in, runs from _downTargetTime to _toTargetTime and interpolates with alpha = (elapsed - down) / (to - down).
 * A pan short enough not to zoom out has no such phase, so down === to, and a frame landing exactly on that time
 * gets alpha = 0/0. A NaN alpha makes the zoom, RA and Dec all NaN for that frame. Where that happens this returns
 * the end view instead, which is what WWT returns from the next frame on.
 *
 * ViewMoverSlew isn't exported, so its prototype is patched the first time WWT starts one.
 *
 * It also leaves the foreground image's opacity alone. WWT counts opacity as part of the camera: a move takes the
 * opacity there was as it started, as its start and its end, and every frame replaces the camera with the move's,
 * opacity and all. So opacity set during a move (the slider, or Roman put back to full strength under a comparison
 * picked as an object's card flies in) was undone on the next frame. Each frame now keeps the opacity there is.
 */
export function patchSlewMover() {
  // eslint-disable-next-line @typescript-eslint/naming-convention
  const control = WWTControl.prototype as unknown as { set__mover(mover: unknown): unknown };
  const setMover = control.set__mover;
  let patched = false;
  control.set__mover = function (mover: unknown) {
    if (!patched && mover !== null && typeof mover === "object" && "_toTargetTime" in mover) {
      patched = true;
      const slew = Object.getPrototypeOf(mover) as SlewMover;
      const getPosition = slew.get_currentPosition;
      slew.get_currentPosition = function (this: SlewMover) {
        let position = getPosition.call(this);
        if (Number.isNaN(position.zoom)) {
          this._complete = true;
          position = this._to.copy();
        }
        position.opacity = WWTControl.singleton.renderContext.viewCamera.opacity;
        return position;
      };
    }
    return setMover.call(this, mover);
  };
}


// a main image's zoom for this screen: the same rules as a view (see zoomLevelForView)
export function zoomLevelForPlace(place: Place, fit: MainImageFit = {}): number {
  return zoomLevelForView({ zoomDeg: place.get_zoomLevel(), ...fit });
}

// Landscape or portrait comes from the WWT canvas; landscape uses the zoom as is. Portrait uses portraitZoomDeg if the
// view has one, otherwise zooms out until the view's width (widthDeg, or zoomDeg if none) fits. That scaling uses the
// window, with the WWT view taken as 75% of its height, since the canvas's height changes with the tour sheet.
export function zoomLevelForView(view: Pick<View, "zoomDeg" | "widthDeg" | "portraitZoomDeg">): number {
  const canvas = WWTControl.singleton.renderContext;
  if (canvas.width > canvas.height) {
    return view.zoomDeg;
  }
  const width = window.innerWidth;
  const height = window.innerHeight * 0.75;
  if (view.portraitZoomDeg !== undefined) {
    return view.portraitZoomDeg;
  }
  return Math.max(view.zoomDeg, (view.widthDeg ?? view.zoomDeg) * (height / width));
}

export function viewForOrientation(view: View): View {
  return { ...view, zoomDeg: zoomLevelForView(view) };
}

function wwtSmallestFov() {
  const renderContext = WWTControl.singleton.renderContext;
  const fovH = renderContext.get_fovAngle();
  const fovW = fovH * renderContext.width / renderContext.height;
  return Math.min(fovW, fovH);
}

function wwtFovH() {
  return WWTControl.singleton.renderContext.get_fovAngle();
}

function wwtFovW() {
  const renderContext = WWTControl.singleton.renderContext;
  return renderContext.get_fovAngle() * renderContext.width / renderContext.height;
}

function wwtLargestFov() {
  const renderContext = WWTControl.singleton.renderContext;
  const fovH = renderContext.get_fovAngle();
  const fovW = fovH * renderContext.width / renderContext.height;
  return Math.max(fovW, fovH);
}

function pointInXY(raDeg: number, decDeg: number): [boolean, boolean] {
  const store = engineStore();
  const renderContext = WWTControl.singleton.renderContext;
  const centerScreen = store.findScreenPointForRADec({ ra: raDeg, dec: decDeg });
  const inX = centerScreen.x >= 0 && centerScreen.x <= renderContext.width;
  const inY = centerScreen.y >= 0 && centerScreen.y <= renderContext.height;
  return [inX, inY];
}

export function inView(raDeg: number, decDeg: number, radius: number, paddingFactor=1.25): boolean {
  const store = engineStore();

  const [inX, inY] = pointInXY(raDeg, decDeg);
  if (inX && inY) {
    return true;
  }

  const dist = R2D * distance(store.raRad, store.decRad, raDeg * D2R, decDeg * D2R);
  const fov = !(inX || inY) ? wwtLargestFov() : (inX ? wwtFovH() : wwtFovW());

  return dist < Math.max(2 * radius, fov);
}

export function placeInView(place: Place, paddingFactor=1.25): boolean {
  const radius = place.get_zoomLevel() / 12;
  return inView(place.get_RA() * 15, place.get_dec(), radius, paddingFactor);
}

export function objectInView(object: ObjectOfInterest, paddingFactor=1.25): boolean {
  let radius = 0;
  if (object.labelRadius) { radius = 1.6 * object.labelRadius; }
  if (object.radius) { radius = Math.max(radius, object.radius); }
  if (radius == 0) {
    radius = Math.max(radius, object.view.zoomDeg / 12);
    if (object.view.widthDeg) { radius = Math.max(radius, object.view.widthDeg / 12); }
  }
  radius *= paddingFactor;

  return inView(object.view.raDeg, object.view.decDeg, radius, paddingFactor);
}
