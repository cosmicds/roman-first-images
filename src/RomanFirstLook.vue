<template>
  <v-app
    id="app"
    :style="cssVars"
    :class="[kiosk ? 'kiosk' : '', drawerOpen && !sidePanel ? 'bottom-drawer-open' : '', { 'controls-beside-slider': controlsOverlay && controlsBesideSlider }]"
    @pointerup="pointerDown = false"
    @pointerdown="pointerDown = true"
  >
    <!-- the controls, defined once and shown in one of two places (see optionsDocked): floating under the buttons,
         or on phones and tablets as an overlay above the bar (controlsOverlay) -->
    <!-- the "i" pages (Roman's science, and the user guide it links to), defined once: in the desktop drawer's info
         sheet, or the phone and tablet overlay (infoOverlay) -->
    <define-info-pages>
      <tab-page
        title="Roman's Science"
        value="science"
      >
        <science-info
          :images-loaded="imagesLoaded"
          @open-user-guide="infoSheetTab = 'user-guide'"
        />
      </tab-page>
      <tab-page
        title="User Guide"
        value="user-guide"
      >
        <user-guide
          :images-loaded="imagesLoaded"
          @open-science="infoSheetTab = 'science'"
        />
      </tab-page>
    </define-info-pages>
    <define-controls>
      <div id="options-content">
        <!-- an X everywhere, also on phones and tablets where the bar's Controls button closes it too, for anyone who
             doesn't think to press that again -->
        <v-tooltip
          text="Hide Controls"
          location="start"
          :open-on-focus="!isiOS"
          :open-on-hover="!isiOS"
          :open-on-click="!isMobile"
        >
          <template #activator="{ props: tooltipProps }">
            <v-icon
              v-bind="tooltipProps"
              class="options-close"
              icon="mdi-close"
              role="button"
              aria-label="Hide Controls"
              tabindex="0"
              @click="showOptions = false"
              @keyup.enter="showOptions = false"
            />
          </template>
        </v-tooltip>
        <!-- grouped in the order the tour introduces them -->
        <div
          role="group"
          aria-labelledby="options-views-heading"
        >
          <div
            id="options-views-heading"
            class="options-heading"
          >
            Camera Views
          </div>
          <v-checkbox
            v-model="roman.show"
            class="options-roman"
            label="Roman View"
            :color="roman.color"
            hide-details
            density="compact"
          ></v-checkbox>
          <!-- stacked rather than side by side, as that row would be the widest in the box -->
          <div
            class="options-compare"
            role="group"
            aria-labelledby="options-compare-caption"
          >
            <div
              id="options-compare-caption"
              class="options-caption"
            >
              Compare
            </div>
            <v-checkbox
              v-model="jwst.show"
              label="Webb"
              :color="jwst.color"
              hide-details
              density="compact"
            ></v-checkbox>
            <v-checkbox
              v-model="hubble.show"
              label="Hubble"
              :color="hubble.color"
              hide-details
              density="compact"
            ></v-checkbox>
          </div>
        </div>
        <v-divider class="options-divider"></v-divider>
        <div
          role="group"
          aria-labelledby="options-labels-heading"
        >
          <div
            id="options-labels-heading"
            class="options-heading"
          >
            Labels
          </div>
          <v-checkbox
            v-model="showLabels"
            class="options-poi"
            label="Points of Interest"
            :color="accentColor2"
            hide-details
            density="compact"
            @update:model-value="labelsChosen"
          ></v-checkbox>
          <v-checkbox
            v-model="showCircle"
            class="options-circle"
            color="roman-accent-red"
            hide-details
            density="compact"
            :disabled="!showLabels"
            @update:model-value="circleChosen"
          >
            <template #label>
              <span class="options-noted-label">
                Region Circle
                <span class="options-note">for selected objects</span>
              </span>
            </template>
          </v-checkbox>
          <!-- not offered on phones (isMobile; see the watcher on it) -->
          <v-checkbox
            v-if="!isMobile"
            v-model="showCoordinates"
            class="options-coordinates"
            color="gray"
            label="Coordinates"
            hide-details
            density="compact"
          ></v-checkbox>
        </div>
        <v-divider class="options-divider"></v-divider>
        <v-checkbox
          v-model="showSlider"
          class="options-opacity"
          label="Opacity Slider"
          :color="accentColor2"
          hide-details
          density="compact"
        ></v-checkbox>
        <v-checkbox
          v-if="false"
          v-model="showConstellations"
          label="Constellations"
          :color="accentColor2"
          hide-details
          density="compact"
        ></v-checkbox>
        <v-checkbox
          v-if="false"
          v-model="showMoon"
          label="Show Moon"
          :color="accentColor2"
          hide-details
          density="compact"
        ></v-checkbox>
        <!-- not offered on phones (isMobile; see the watcher on it) -->
        <v-checkbox
          v-if="!isMobile"
          v-model="showComparisonPicker"
          label="Comparison Images"
          :disabled="tellMeMoreComparisons.length == 0"
          :color="accentColor2"
          hide-details
          density="compact"
          @update:model-value="comparisonPickerChosen"
        ></v-checkbox>
        <!-- last, as its sliders make it the tallest group: they open under its checkbox -->
        <v-divider class="options-divider"></v-divider>
        <div class="options-adjust">
          <div class="options-adjust-row">
            <v-checkbox
              v-model="showBrightnessContrast"
              label="Adjust Image"
              :color="accentColor2"
              hide-details
              density="compact"
            ></v-checkbox>
            <!-- there while the sliders are, greyed out with nothing to reset. Hidden rather than removed otherwise, so
                 its room is kept and the column doesn't widen (and the grid shift) as it appears -->
            <v-btn
              :class="['bc-reset', { 'bc-reset-hidden': !showBrightnessContrast }]"
              :aria-hidden="!showBrightnessContrast"
              :tabindex="showBrightnessContrast ? undefined : -1"
              icon="mdi-restore"
              size="x-small"
              variant="text"
              aria-label="Reset brightness and contrast"
              title="Reset"
              :color="accentColor2"
              :disabled="!imageAdjusted"
              @click="resetImageAdjustments"
            />
          </div>
          <brightness-contrast
            v-if="showBrightnessContrast"
            v-model:brightness="wwtBrightness"
            v-model:contrast="wwtContrast"
            class="options-adjust-sliders"
            :color="accentColor2"
          />
        </div>
      </div>
    </define-controls>

    <webgl-test @webgl2-disabled="showWebGL2Warning = true" />

    <VideoWrapper
      v-model="showVideoSheet"
      youtube-src="https://www.youtube.com/embed/ZsIkLuw2Y68?si=wOzU-B0malOA0kW1"
    />

    <v-main>
      <div
        id="main-content"
        ref="mainContent"
        :class="{ 'has-selection': selectedObject }"
      >
        <!-- capture phase: WWT's canvas handlers stop pointermove (while a button or finger is down) and wheel
             events from propagating, so listeners in the bubble phase here never see a drag or a scroll -->
        <WorldWideTelescope
          :wwt-namespace="wwtNamespace"
          @pointerdown.capture="visitorMovedCamera = true"
          @wheel.capture="visitorMovedCamera = true"
          @pointermove.capture="() => {
            if (pointerDown) cancelMove();
          }"
        ></WorldWideTelescope>

        <wwt-tracked-content
          v-for="(place, index) in topLevelPlaces"
          :key="index"
          :place="place"
          :name="place.get_name()"
          :offset-radius="1.75 * (place.get_zoomLevel() / 12)"
          :offset-theta="90"
          :visible="showLabels && atTopLevel && !selectedObject"
          @click="handleSelection(place, 'click')"
          @dblclick="handleSelection(place, 'dblclick')"
        >
          <template #default="{ onClick, onDoubleClick }">
            <button
              class="tracked-places top-level-place"
              @keydown.enter="onClick"
              @click="onClick"
              @dblclick="onDoubleClick"
            >
              {{ place.get_name() }}
            </button>
          </template>
        </wwt-tracked-content>

        <!-- offset-radius is turned into pixels at half scale (useTrackedElements divides by 2), so labelRadius, in true
             sky degrees, is doubled. The default, 1.25 × radius, lands 0.625 of the way out to the region circle -->
        <wwt-tracked-content
          v-for="(object, index) in currentObjectsOfInterest"
          :key="`${mode}-${index}`"
          :ra="object.view.raDeg"
          :dec="object.view.decDeg"
          :offset-radius="object.labelRadius !== undefined ? 2 * object.labelRadius : 1.25 * (object.radius ?? (object.view.zoomDeg / 12))"
          :offset-theta="object.labelTheta ?? -30"
          :name="object.name"
          :visible="showLabels && !atTopLevel && (!selectedObject || selectedObject.name === object.name)"
          :show-close="selectedObject?.name === object.name"
          @click="selectObject(object)"
          @close="dismissSelectedObject"
        >
          <template #default="{ onClick, onDoubleClick }">
            <!-- compared by name: selectedObject holds a reactive copy, so it's never === object -->
            <button
              class="tracked-places"
              :class="{ 'is-active': selectedObject?.name === object.name }"
              @keydown.enter="onClick"
              @click="onClick"
              @dblclick="onDoubleClick"
            >
              {{ object.name }}
              <font-awesome-icon
                v-if="objectComparisons(object).length"
                :icon="objectComparisons(object).length > 1 ? 'images' : 'image'"
                size="xs"
              />
            </button>
          </template>

        </wwt-tracked-content>

        <splash-screen
          v-model="showSplashScreen"
          title="Roman's First Images"
          :css-vars="cssVars"
          @close="selection => closeSplashScreen(selection)"
        ></splash-screen>

        <wwt-loader v-model="isLoading" />

        <!-- This block contains the elements (e.g. icon buttons displayed at/near the top of the screen -->

        <div id="top-content">
          <div
            v-if="!(hideUI || barLayout)"
            id="left-buttons"
            v-hide="hideUI"
          >
            <!-- in the dock's order (Tour, Controls, About Image, Information, Pick Image); on phones and tablets
                 they're in the drawer's bar instead (barLayout) -->
            <!-- not lit for an object's card opened with the tour closed (exploring): it shares the tour's sheet but
                 isn't the tour, and pressing the button then opens the tour -->
            <icon-button
              :model-value="showTour && !showTextSheet && !exploring"
              class="sheet-toggle"
              :disabled="buttonDisabled('tour')"
              icon="signs-post"
              :aria-label="tourComingSoon ? 'Tour coming soon' : showTour && !showTextSheet && !exploring ? 'Close Tour' : 'Show Tour'"
              :color="accentColor2"
              :focus-color="accentColor2"
              :tooltip-text="tourComingSoon ? 'Tour coming soon!' : showTour && !showTextSheet && !exploring ? 'Close Tour' : 'Show Tour'"
              tooltip-location="end"
              size="1x"
              @update:model-value="toggleTour"
            />
            <!-- open, it keeps its icon and shows as pressed (the sheet-toggle active style), as in the dock, rather than
                 turning into an X -->
            <icon-button
              id="options-toggle"
              v-model="showOptions"
              class="sheet-toggle"
              :disabled="buttonDisabled('controls')"
              icon="sliders"
              :aria-label="showOptions ? 'Hide Controls' : 'Show Controls'"
              :color="accentColor2"
              :focus-color="accentColor2"
              :tooltip-text="showOptions ? 'Hide Controls' : 'Show Controls'"
              tooltip-location="end"
              size="1x"
            />
            <icon-button
              :model-value="tellMeMoreOpen"
              class="sheet-toggle"
              :disabled="buttonDisabled('about-image')"
              icon="lightbulb"
              aria-label="About this Image"
              :color="accentColor2"
              :focus-color="accentColor2"
              tooltip-text="About this Image"
              tooltip-location="end"
              size="1x"
              @update:model-value="toggleTellMeMore"
            />
            <icon-button
              id="info-icon"
              :model-value="generalInfoOpen"
              class="sheet-toggle"
              :disabled="buttonDisabled('info')"
              icon="info"
              aria-label="Learn More / About this App"
              :color="accentColor2"
              :focus-color="accentColor2"
              tooltip-text="Learn More / About this App"
              tooltip-location="end"
              size="1x"
              @update:model-value="toggleGeneralInfo"
            />
            <icon-button
              v-model="showImagePicker"
              class="sheet-toggle"
              :disabled="buttonDisabled('images')"
              icon="images"
              aria-label="Pick Another Image"
              :color="accentColor2"
              :focus-color="accentColor2"
              tooltip-text="Pick Another Image"
              tooltip-location="end"
              size="1x"
            />
            <!-- the controls panel, floating by the column; on phones and tablets it goes in the bottom drawer
                 instead, where it doesn't cover the sky -->
            <reuse-controls v-if="showOptions && !hideUI && !optionsDocked && !controlsInSideDrawer" />
            <!-- <icon-button
              v-if="!(hideUI || kiosk)"
              v-model="showVideoSheet"
              class="sheet-toggle"
              icon="video"
              aria-label="Watch video"
              :color="accentColor2"
              :focus-color="accentColor2"
              tooltip-text="Watch video"
              tooltip-location="end"
              size="1x"
            /> -->
            <!-- don't use folder-view for now., but keep in case we want it later -->
            <folder-view
              v-if="false"
              v-show="folder.get_children()?.length ?? 0 > 0"
              :class="['folder-view', smallSize ? 'folder-view-tall' : '']"
              :root-folder="folder"
              :background-color="accentColor"
              :thumbnail-color="thumbnailColor"
              :highlight-color="highlightColor"
              :text-color="textColor"
              flex-direction="column"
              :start-expanded="false"
              @select="({ item, type }) => handleSelection(item, type)"
            >
              <template #header="{ toggleExpanded, expanded, contentId }">
                <button
                  type="button"
                  class="fv-header"
                  :aria-expanded="expanded"
                  :aria-controls="contentId"
                  @click="toggleExpanded()"
                >
                  <span>Explore</span>
                  <font-awesome-icon
                    :icon="expanded ? 'chevron-up' : 'chevron-down'"
                    aria-hidden="true"
                  />
                </button>
              </template>
            </folder-view>
          </div>
          <div
            id="center-buttons"
            v-hide="hideUI"
          >
            <!-- the current image's name; click it for the list of images. Hidden while the labels show the images'
                 own names on the sky (Points of Interest on, zoomed out past the objects' labels), so the name
                 isn't shown twice -->
            <v-menu
              v-if="mainImageInView && topLevelPlaces[mode] && !(showLabels && atTopLevel)"
              location="bottom center"
            >
              <template #activator="{ props: menuProps }">
                <button
                  id="current-image-label"
                  type="button"
                  v-bind="menuProps"
                >
                  {{ topLevelPlaces[mode].get_name() }}
                </button>
              </template>
              <v-list density="compact">
                <v-list-item
                  v-for="(place, index) in topLevelPlaces"
                  :key="index"
                  :title="place.get_name()"
                  :active="index === mode"
                  @click="goToImageFromMenu(index)"
                >
                  <template #prepend>
                    <imageset-preview
                      :place="place"
                      class="goto-preview"
                    />
                  </template>
                </v-list-item>
              </v-list>
            </v-menu>
            <!-- The menu's rows are drawn only as they scroll into view, so without a set width it widens and narrows
              to fit the longest name showing. 24rem fits the longest list (the Galactic Center's, 379px); the field's
              width wins where it's wider, and the screen's where that's narrower. -->
            <v-select
              v-if="showComparisonPicker && tellMeMoreComparisons.length > 0"
              :model-value="shownComparison"
              class="comparison-picker"
              :menu-props="{ width: '24rem' }"
              :items="tellMeMoreComparisons"
              item-title="name"
              item-value="key"
              :label="shownComparison ? 'Comparison image' : undefined"
              placeholder="Choose comparison"
              density="compact"
              variant="outlined"
              hide-details
              clearable
              persistent-clear
              bg-color="surface"
              :color="accentColor"
              @update:model-value="pickComparison"
            >
              <template #item="{ props: itemProps, item }">
                <v-list-item v-bind="itemProps">
                  <template #prepend>
                    <imageset-preview
                      v-if="item.raw.place"
                      class="comparison-preview"
                      :place="item.raw.place"
                    />
                  </template>
                </v-list-item>
              </template>
            </v-select>
          </div>
          <div id="right-buttons">
            <!-- a link to the camera's view, and an image of it; up here, on every screen, so it's found without a
                 tour step pointing it out -->
            <share-view
              v-if="!hideUI"
              v-slot="{ props: shareProps }"
              :image="mode"
              :comparison="shownComparison ?? undefined"
              :opacity="sliderTowardTopLayer"
              :object-of-interest="selectedObject?.name ?? undefined"
            >
              <icon-button
                id="share-view-button"
                :activator-props="shareProps"
                icon="share-nodes"
                aria-label="Share this view"
                :color="accentColor2"
                :focus-color="accentColor2"
                tooltip-text="Share this view"
                tooltip-location="start"
                size="1x"
              />
            </share-view>
            <icon-button
              v-if="kiosk && !fullscreen"
              id="fullscreen-icon"
              :icon="fullscreen ? 'compress' : 'expand'"
              aria-label="Make fullscreen"
              :color="accentColor2"
              :focus-color="accentColor2"
              :tooltip-text="`${fullscreen ? 'Exit' : 'Make'} fullscreen`"
              tooltip-location="start"
              size="1x"
              @activate="fullscreen = !fullscreen"
            />
          </div>
        </div>

        <div
          v-show="showPlaceHighlights"
          :class="['place-info', smallSize ? 'place-info-tall' : '']"
        ></div>

        <!-- This block contains the elements (e.g. the project icons) displayed along the bottom of the screen -->


        <div
          id="bottom-content"
          v-hide="hideUI"
        >
          <coordinate-readout
            v-if="showCoordinates"
            :orientation="barLayout ? 'row' : 'column'"
          ></coordinate-readout>
          <scalebar
            :width="1920"
            :breakpoints="breakpoints"
            :visible="showScalebar && !zooming"
            class="scalebar"
          >
          </scalebar>
          <!-- no infobox: an object's card only shows once its label is clicked (selectObject), in the tour sheet -->
          <!-- the opacity slider, then the image credit, sit to the left of the logos -->
          <div id="credit-row">
            <!--
              One slider, fading the image picked on the right in over the one picked on the left (see sliderBottom and
              sliderTop). Where there are comparisons on offer (an object's card or a tour step that lists them) the
              slider is up even with "Opacity Slider" unticked, since its pickers are the way to them; except while
              Tell Me More is open: that has its own comparison slider, so this one steps aside.
            -->
            <crossfade-slider
              v-if="opacitySliderShown"
              v-model="sliderTowardTopLayer"
              class="opacity-slider"
              color="secondary"
              :disabled="sliderComparesNothing"
            >
              <template #left>
                <slider-end-picker
                  v-model="sliderBottom"
                  v-model:open="bottomPickerOpen"
                  :options="sliderBottomOptions"
                  :persistent="pickersOpenedByStep"
                  aria-label="Underneath"
                />
              </template>
              <template #right>
                <slider-end-picker
                  v-model="sliderTop"
                  v-model:open="topPickerOpen"
                  :options="sliderTopOptions"
                  :persistent="pickersOpenedByStep || sliderListPreviewing"
                  aria-label="On top"
                />
              </template>
            </crossfade-slider>
            <!-- <div class="perma-credit">
              Image Credit: Roman Space Telescope/NASA
            </div> -->
            <!-- <div
              v-if="!smallSize"
              id="body-logos"
            >
              <credit-logos
                logo-size="2rem"
                :default-logos="[]"
                :extra-logos="extraLogos"
              />
            </div> -->
          </div>
        </div>

        <div
          v-if="!imagesLoaded.some((loaded) => loaded) && showComingSoon"
          id="coming-soon"
        >
          <!-- close icon -->
          <font-awesome-icon
            id="close-coming-soon"
            icon="times"
            size="lg"
            tabindex="0"
            @click="showComingSoon = false"
            @keyup.enter="showComingSoon = false"
          ></font-awesome-icon>
          <div class="coming-soon-text">
            <h1>Coming Soon!</h1>
            <p>
              Please <strong>REFRESH</strong> this page after December 7, 3:30pm EDT to load the Roman's First Images
            </p>
            <p>
              For now, you can explore this full-sky image from NOIRLab and the Digital Sky Survey and get used to
              navigating around the sky in WorldWide Telescope.
            </p>
          </div>
        </div>

        <Teleport
          :key="sidePanel ? 'side' : 'bottom'"
          defer
          to="#tour-dock"
          :disabled="!tourNotFloating"
        >
          <transition name="fade-transition">
            <div
              v-if="showTour && !showTextSheet && currentTour"
              id="tour-location"
              :class="tourNotFloating ? 'tour-docked' : 'tour-floating'"
            >
              <tour-sheet
                :key="mode"
                :tour="currentTour"
                :class="[selectedObject ? 'object-selected' : 'tour-step-selected', {
                  'object-out-of-view':
                    selectedObject && !selectedObjectInView
                }]"
                :show-breadcrumbs="!selectedObject"
                :hide-next="onPage"
                :hide-previous="onPage"
                :show-controls="showTourControls"
                :small-size="smallSize"
                :accent-color="`rgb(var(--v-theme-secondary))`"
                :border-color="selectedObject ? 'transparent' : 'rgb(var(--v-theme-primary))'"
                :background-color="'rgba(var(--v-theme-surface), 0.8)'"
                :text-color="`rgb(var(--v-theme-primary))`"
                :font-size="sidePanel && tourNotFloating ? 'calc(1.15 * var(--default-font-size))' : 'var(--default-font-size)'"
                :show-close="true"
                :swipe-to-close="tourNotFloating && !sidePanel && !barLayout"
                :swipe-steps="!onPage"
                :close-label="onPage && !exploring ? 'Back to tour' : 'Close'"
                :reset-before-next="resetBeforeNext"
                @reset-before-next="resetBeforeNext = false"
                @close="closeSheet"
              >
                <template #default="{ step }">
                  <tour-content
                    :step="step"
                    @action="handleTourAction"
                  >
                    <template
                      v-if="selectedObject"
                      #default
                    >
                      <div class="selected-object-card">
                        <div class="selected-object-header">
                          <h3>{{ selectedObject.name }}</h3>
                          <v-btn
                            v-if="selectedObject && !selectedObjectInView"
                            density="compact"
                            @click="selectObject(selectedObject)"
                          >
                            Recenter Object
                          </v-btn>
                        </div>
                        <p
                          v-for="(paragraph, index) in selectedObject.description.split(/\n\s*\n/)"
                          :key="index"
                          v-html="simpleMarkdownParse(paragraph)"
                        ></p>
                        <local-scope
                          v-if="shownComparison"
                          :place="comparisonPlace(shownComparison)"
                          #default="{ place }"
                        >
                          <template
                            v-if="place.htmlDescription"
                          >
                            <hr class="selected-comparison-text-divider" />
                            <p v-html="place.htmlDescription"></p>
                            <local-scope
                              :imageset="place?.get_studyImageset()"
                              #default="{ imageset }"
                            >
                              <p
                                v-if="imageset.get_creditsText()"
                              >
                                <small><em>
                                  <a
                                    v-if="imageset.get_creditsUrl()"
                                    href="imageset.get_creditsUrl()"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                  >
                                    {{ imageset.get_creditsText() }}
                                  </a>
                                  <span v-else>{{ imageset.get_creditsText() }}</span>
                                </em></small>
                              </p>
                            </local-scope>
                          </template>
                        </local-scope>
                      </div>
                    </template>
                  </tour-content>
                </template>
                <!-- In Next's place on the tour's last step: Close, which turns the tour off. (An object's card over a
                     tour step goes back to it with its X, closeSheet) -->
                <template
                  v-if="onLastTourStep"
                  #next="{ buttonProps }"
                >
                  <v-btn
                    v-bind="buttonProps"
                    @click="handleTourAction('close')"
                  >
                    Close
                  </v-btn>
                </template>
              </tour-sheet>
            </div>
          </transition>
        </Teleport>

        <!-- <v-dialog
          v-model="showImagePicker"
          :fullscreen="smAndDown"
          :max-width="smAndDown ? undefined : '600px'"
        > -->
        <!-- Phones and tablets: the "i" pages as a full-screen overlay down to the bar, as the image picker is (and
             for the same reasons: the bar's buttons close or switch it, as does its X). Tell Me More stays in the
             drawer. In v-main, as the bar layout's overlays all are, for --v-layout-bottom (see .above-bar) -->
        <v-dialog
          v-if="barLayout"
          attach="main.v-main"
          :model-value="infoOverlay"
          fullscreen
          :scrim="false"
          persistent
          no-click-animation
          :retain-focus="false"
          content-class="above-bar"
          :content-props="overlayContentProps(() => { sheet = null; })"
        >
          <div
            v-if="infoOverlay"
            class="overlay-box"
          >
            <tabbed-sheet
              v-model:tab="infoSheetTab"
              class="info-sheet info-overlay"
              tab-color="rgb(var(--v-theme-secondary))"
              slider-color="rgb(var(--v-theme-color-tone-2))"
              align-tabs="start"
              hide-tabs
              only-show-one
              @close="sheet = null"
            >
              <reuse-info-pages />
            </tabbed-sheet>
          </div>
        </v-dialog>

        <!-- Phones and tablets: the controls as an overlay above the bar, in the middle of the screen, sized to the
             panel and smaller than the image picker. No scrim: the sky around it stays usable, so the image can be seen
             changing as its options change. The bar's Controls button closes it. In v-main (see .above-bar) -->
        <v-dialog
          v-if="barLayout"
          attach="main.v-main"
          :model-value="controlsOverlay"
          fullscreen
          :scrim="false"
          persistent
          no-click-animation
          :retain-focus="false"
          :content-class="['above-bar', 'controls-overlay', { 'beside-slider': controlsBesideSlider, 'no-slider': !opacitySliderShown }]"
          :content-props="overlayContentProps(() => { showOptions = false; })"
        >
          <reuse-controls v-if="controlsOverlay" />
        </v-dialog>

        <!-- In the bar layout it stops above the bar, which stays usable: the Images button there closes it again (as
             does its X; no closing on a click elsewhere, which would race that button's own toggle), and the other
             buttons switch to their panels. Focus isn't held in it, so the bar can be reached by keyboard. There, it's
             in v-main (see .above-bar) -->
        <v-dialog
          v-model="showImagePicker"
          :attach="barLayout ? 'main.v-main' : false"
          fullscreen
          :scrim="!barLayout"
          :persistent="barLayout"
          :no-click-animation="barLayout"
          :retain-focus="!barLayout"
          :content-class="barLayout ? 'above-bar' : undefined"
          :content-props="barLayout ? overlayContentProps(() => { showImagePicker = false; }) : undefined"
        >
          <!-- a box to size: ImagePicker's root is two elements (its heading and its grid) -->
          <div class="overlay-box">
            <image-picker
              :labels="topLevelPlaces.map((place) => place.get_name())"
              :image-urls="tourThumbnails"
              :current="mode"
              :picked="pickedImage"
              @select="pickImage"
              @jump="jumpToImage"
              @close="showImagePicker = false"
            />
          </div>
        </v-dialog>

        <splash-gesture
          v-if="showTour && stepShowsGesture"
          v-model="gestureShown"
          :class="{ 'beside-floating-tour': tourFloating }"
          :close-on-click="false"
        />

        <!-- privacy setup -->
        <v-dialog
          id="cds-privacy-policy"
          v-model="showPrivacyPolicyInfo"
          class="cds-privacy-policy__dialog"
          :scrim="false"
          max-width="400px"
          :capture-focus="false"
        >
          <CDSPrivacyPolicy
            v-model="showPrivacyPolicyInfo"
            v-model:response-opt-out="responseOptOut"
            v-model:gtag-consent="gtagConsent"
            v-focus-toggle="showDataCollectionOptOut"
            tabindex="-1"
          />
        </v-dialog>

        <!-- rating prompt, shown once a while after load (see useUserExperienceRating) -->
        <UserExperienceDialog
          :show-rating="showRatingDialog"
          :question="question"
          @dismiss="dismissRating"
          @rating="(rating) => updateUserExperienceInfo(rating, null)"
          @finish="
            (rating, comment) => {
              updateUserExperienceInfo(rating, comment);
              showRating = false;
            }
          "
          @opt-out="optOutRating"
          @what-is-this="showPrivacyPolicyInfo = true"
        />

      </div>
    </v-main>

    <v-navigation-drawer
      id="drawer"
      :key="sidePanel ? 'side' : 'bottom'"
      v-model="drawerOpen"
      tag="aside"
      aria-label="Information"
      :location="sidePanel ? 'start' : 'bottom'"
      :width="sidePanel ? sideDrawerWidth : drawerHeight"
      :mobile-breakpoint="0"
      :class="[sidePanel ? 'drawer-side' : 'drawer-bottom', { 'drawer-bar': barLayout, 'drawer-object': barLayout && objectCardOpen && tourNotFloating, 'drawer-shut': drawerShut }]"
      :temporary="false"
      :touchless="barLayout"
    >
      <!-- phones and tablets: the drawer's swipe strip, always at its top. Swipe down (or tap) to collapse the drawer
           to its bar, keeping what's on; swipe up (or tap) to bring it back -->
      <button
        v-if="barLayout"
        id="drawer-grab"
        v-touch="{ up: expandDrawer, down: collapseDrawer }"
        type="button"
        :class="[{ 'object-out-of-view': selectedObject && !selectedObjectInView }]"
        :aria-label="drawerCollapsed || !drawerHasPanels ? 'Show panel' : 'Hide panel'"
        :title="drawerCollapsed || !drawerHasPanels ? 'Show panel' : 'Hide panel'"
        @click="toggleDrawerCollapsed"
      ></button>
      <div
        v-show="!(barLayout && drawerCollapsed)"
        id="drawer-panels"
      >
        <div id="tour-dock"></div>
        <!-- the side drawer's controls, under its content (controlsInSideDrawer). With the tour their room is kept
             with them closed, so its Back/Next row stays put; the info sheet takes the whole height then -->
        <div
          v-if="sidePanel && (tourNotFloating || controlsInSideDrawer)"
          id="side-controls"
        >
          <reuse-controls v-if="controlsInSideDrawer" />
        </div>
        <!-- the info sheet in the drawer: on desktop all its pages; on phones and tablets only Tell Me More, the
             "i" pages opening as a full-screen overlay instead (infoOverlay, below the drawer) -->
        <tabbed-sheet
          v-show="showTextSheet && !infoOverlay"
          :tab="barLayout ? 'tell-me-more' : infoSheetTab"
          class="info-sheet"
          tab-color="rgb(var(--v-theme-secondary))"
          slider-color="rgb(var(--v-theme-color-tone-2))"
          align-tabs="start"
          hide-tabs
          only-show-one
          @update:tab="(tab: string) => { if (!barLayout) infoSheetTab = tab; }"
          @close="showTextSheet = false"
        >
          <!-- One page at a time, no tab bar: the "i" opens Roman's science, which links to the user guide (and the
               guide back); the lightbulb opens Tell Me More (see generalInfoOpen) -->
          <reuse-info-pages v-if="!barLayout" />
          <tab-page
            v-if="barLayout || infoSheetTab === 'tell-me-more'"
            title="Tell Me More"
            value="tell-me-more"
          >
            <tell-me-more
              v-model:alternate="alternateImageA"
              :show-alternate="mode === 1 && mainImageInView"
              :title="currentTourTitle"
              :place="topLevelPlaces[mode]"
              :alternate-text="mode === 1 ? grismDescription : undefined"
            />
          </tab-page>
        </tabbed-sheet>
      </div>
      <!-- phones and tablets: the bar along the bottom, always there. Each button turns its panel on or off (Tour and
           Controls can both be on; Info takes the drawer to itself), and with the drawer collapsed brings it back with
           its panel on. Images opens the image picker, as the button up top does on larger screens -->
      <nav
        v-if="barLayout"
        id="drawer-bar"
        aria-label="Panels"
      >
        <!-- Each button has a small name under it (the bar is tall enough for them: barHeight), as touchscreens have
             no hover tooltips to name them. Hidden from screen readers, which have the buttons' aria-labels. With the
             names there the tooltips go, as on a touchscreen a tap would only flash the same name up over the panel it
             opened -->
        <!-- not lit while exploring, as the button up top -->
        <div class="bar-item">
          <icon-button
            :model-value="showTour && !showTextSheet && !exploring"
            class="sheet-toggle"
            :disabled="buttonDisabled('tour')"
            icon="signs-post"
            :aria-label="tourComingSoon ? 'Tour coming soon' : 'Tour'"
            :color="accentColor2"
            :focus-color="accentColor2"
            tooltip-text="Tour coming soon!"
            tooltip-location="top"
            :show-tooltip="tourComingSoon"
            size="1x"
            @update:model-value="barTour"
          />
          <span
            class="bar-label"
            aria-hidden="true"
          >Tour</span>
        </div>
        <div class="bar-item">
          <icon-button
            :model-value="controlsOverlay"
            class="sheet-toggle"
            :disabled="buttonDisabled('controls')"
            icon="sliders"
            aria-label="Controls"
            :color="accentColor2"
            :focus-color="accentColor2"
            tooltip-text="Controls"
            tooltip-location="top"
            :show-tooltip="false"
            size="1x"
            @update:model-value="barControls"
          />
          <span
            class="bar-label"
            aria-hidden="true"
          >Controls</span>
        </div>
        <div class="bar-item">
          <icon-button
            :model-value="tellMeMoreOpen"
            class="sheet-toggle"
            :disabled="buttonDisabled('about-image')"
            icon="lightbulb"
            aria-label="About this Image"
            :color="accentColor2"
            :focus-color="accentColor2"
            tooltip-text="About this Image"
            tooltip-location="top"
            :show-tooltip="false"
            size="1x"
            @update:model-value="barTellMeMore"
          />
          <span
            class="bar-label"
            aria-hidden="true"
          >About Image</span>
        </div>
        <div class="bar-item">
          <icon-button
            :model-value="generalInfoOpen"
            class="sheet-toggle"
            :disabled="buttonDisabled('info')"
            icon="info"
            aria-label="Learn More / About this App"
            :color="accentColor2"
            :focus-color="accentColor2"
            tooltip-text="Learn More / About this App"
            tooltip-location="top"
            :show-tooltip="false"
            size="1x"
            @update:model-value="barInfo"
          />
          <span
            class="bar-label"
            aria-hidden="true"
          >More Info</span>
        </div>
        <div class="bar-item">
          <icon-button
            :model-value="showImagePicker"
            class="sheet-toggle"
            :disabled="buttonDisabled('images')"
            icon="images"
            aria-label="Pick Another Image"
            :color="accentColor2"
            :focus-color="accentColor2"
            tooltip-text="Pick Another Image"
            tooltip-location="top"
            :show-tooltip="false"
            size="1x"
            @update:model-value="barImages"
          />
          <span
            class="bar-label"
            aria-hidden="true"
          >Pick Image</span>
        </div>
      </nav>
    </v-navigation-drawer>

    <v-slide-y-transition>
      <DataCollectionOptOutFooter
        v-model:show="showDataCollectionOptOut"
        v-model:show-privacy-policy="showPrivacyPolicyInfo"
        v-model:response-opt-out="responseOptOut"
        :order="sidePanel ? 0 : -1"
      />
    </v-slide-y-transition>
  </v-app>
</template>

<script setup lang="ts">
import { storeToRefs } from "pinia";
import { ref, computed, watch, onMounted, nextTick, useTemplateRef } from "vue";
import { createReusableTemplate } from "@vueuse/core";
import { useFullscreen } from "./composables/useFullscreen";
import { D2R, H2R, distance } from "@wwtelescope/astro";
import { Circle, Folder, Imageset, Place, Tile, WWTControl } from "@wwtelescope/engine";
import { Thumbnail } from "@wwtelescope/engine-types";
import { GotoRADecZoomParams, engineStore } from "@wwtelescope/engine-pinia";
import {
  blurActiveElement,
  useWWTKeyboardControls,
  createTrackingTimer,
  CDSPrivacyPolicy,
  DataCollectionOptOutFooter,
  simpleMarkdownParse,
} from "@cosmicds/vue-toolkit";
import { useUserExperienceRating } from "./privacy/useUserExperience";
import UserExperienceDialog from "./privacy/UserExperienceDialog.vue";
import { useGtagConsent } from "./privacy/useGtagConsent";
import { usePrivacy } from "./privacy/usePrivacy";
import { useDisplay, useTheme } from "vuetify";
import { useBrightnessContrast } from "./composables/useBrightnessContrast";
import { isTileBigEnough, objectInView, patchSlewMover, placeInView } from "./wwt-hacks";
import { type ComparisonOption, type ItemSelectionType, type TourStepOptions, type TourSetup, type SliderLeftChoice, type SliderRightChoice, type DockButton } from "./types";

type SheetType = "text" | "video";
type CameraParams = Omit<GotoRADecZoomParams, "instant">;
export interface RomanFirstLookProps {
  wwtNamespace?: string;
  initialCameraParams?: CameraParams;
}

// eslint-disable-next-line @typescript-eslint/ban-ts-comment
// @ts-expect-error
Tile.prototype.isTileBigEnough = isTileBigEnough;
patchSlewMover();

const searchParams = new URLSearchParams(window.location.search);
const kiosk = searchParams.get("kiosk")?.toLowerCase() === "true";
if (kiosk) {
  document.body.classList.add("kiosk");
}

const store = engineStore();

const { foregroundImageset, raRad, decRad, zoomDeg } = storeToRefs(store);

const keyboardControls = useWWTKeyboardControls(store);

const fullscreen = useFullscreen();
const hideUI = computed(() => fullscreen.value && !kiosk);

const devFromEnv = import.meta.env.VITE_DEV_BRANCH;
const onDev = devFromEnv != undefined ? devFromEnv.toLowerCase() === "true" : window.location.pathname.split("/").includes("dev");

// TODO: Determine this in a better way
const display = useDisplay();
const theme = useTheme();

withDefaults(defineProps<RomanFirstLookProps>(), {
  wwtNamespace: "romans-first-images",
});

const { brightness: wwtBrightness, contrast: wwtContrast } = useBrightnessContrast('#wwtcmpt0');
// the Brightness & Contrast checkbox. Turning it off (or its panel's X) puts the image back as it was
const showBrightnessContrast = ref(false);
function resetImageAdjustments() {
  wwtBrightness.value = 1;
  wwtContrast.value = 1;
}
// the Reset buttons are greyed out (rather than hidden, so nothing shifts) with nothing to reset
const imageAdjusted = computed(() => wwtBrightness.value !== 1 || wwtContrast.value !== 1);
watch(showBrightnessContrast, (show) => {
  if (!show) {
    resetImageAdjustments();
  }
});

function showAlternateImage(mode: Mode, on: boolean) {
  if (mode !== 1) return;
  if (on && grismImageset) {
    store.setForegroundImageByName(grismImageset.get_name());
  } else {
    const iset = wtmls[mode].place?.get_studyImageset();
    if (iset) {
      store.setForegroundImageByName(iset.get_name());
    }
  }
}

const alternateImageA = ref(false);
watch(alternateImageA, (alternate: boolean) => {
  showAlternateImage(1, alternate);
});

// If we have any A/B testing flags, put them up here so they can be added to the tracking data.

// ?splash=false skips the splash; fixed at load, unlike showSplashScreen, which also goes false when it's closed
const splashSkipped = searchParams.get("splash")?.toLowerCase() === "false";
const showSplashScreen = ref(!splashSkipped);
const showWebGL2Warning = ref(false);

// privacy & user experience //
const STORY_NAME = "roman-first-images" as const;
const CDS_API_KEY = import.meta.env.VITE_CDS_API_KEY ?? "";
const gtagConsent = useGtagConsent(true);


// rating's timeout runs independently of the splash/privacy dialogs, so gate its visibility on both being done first
const showRatingDialog = computed(() => showRating.value && !showSplashScreen.value && !showDataCollectionOptOut.value && !showImagePicker.value);

let privacyPrefix: string= STORY_NAME;
if (onDev) {
  privacyPrefix = `${privacyPrefix}-dev`;
}
const {
  createUserEntry,
  responseOptOut,
  userID,
  showDataCollectionOptOut,
  showPrivacyPolicyInfo,
  conditionalShowPrivacyDialog,
} = usePrivacy({
  apiKey: CDS_API_KEY,
  optOutKey: `${privacyPrefix}:optOut`,
  userIDKey: `${privacyPrefix}:userID`,
  storyPath: `/${STORY_NAME}`,
  resetData: resetTrackingData,
  getData: getTrackingData,
});

watch(responseOptOut, (newVal) => {
  if (newVal === false) {
    gtagConsent.value = true;
  } else if (newVal === true) {
    gtagConsent.value = false;
  }
  if (newVal !== null) { // answered: the footer's Allow / Opt Out don't close it themselves
    showDataCollectionOptOut.value = false;
  }
});

watch(showDataCollectionOptOut, (isOpen, wasOpen) => {
  // if we close it without answering, set responseOptOut to false (this is an opt out not an opt in)
  if (wasOpen && !isOpen && responseOptOut.value === null) {
    responseOptOut.value = false;
  }
});

const {
  showRating,
  question,
  dismiss: dismissRating,
  optOut: optOutRating,
  updateUserExperienceInfo,
  initializePrompt,
} = useUserExperienceRating({
  storyPrefix: STORY_NAME,
  uuid: userID,
  apiKey: CDS_API_KEY,
  responseOptOut,
  timeout: 45_000,
  questions: ["How do you like this app?"],
  mixin: true,
  dev: onDev,
});


/**** END OF FRONTMATTER ****/
/*** BEGIN STORY RELATED CODE HERE ***/

const extraLogos = [
  // {
  //   alt: "Center for Astrophysics | Harvard & Smithsonian Logo",
  //   src: "./CfA_Logo_Vertical_Reverse.png",
  //   href: "https://www.cfa.harvard.edu/",
  //   name: "cfa",
  // },
  {
    alt: "Roman Space Telescope",
    src: "./Roman-insignia-white.png",
    href: "https://science.nasa.gov/mission/roman-space-telescope/",
    name: "Roman Space Telescope",
  },
];

const breakpoints: [number, number, string][] = [
  [15, 3.5, "~ Rubin Field of View (3.5 degrees)"],
  [4, 3.5, "Rubin Field of View (3.5 degrees)"],
  [1, 0.5, "Roman Field of View (0.8 degrees)"],
  [1, 0.5, "Full Moon (0.5 degrees)"],
  [0.25, 5 / 60, "JWST Field of View (5 arcmin)"],
  [5 / 60, 1 / 60, "1 arcmin"],
  [1 / 60, 30 / 3600, "0.5 arcmin"],
  [0, 1 / 3600, "1 arcsec"],
];

/* Properties related to device/screen characteristics */
const smallSize = computed(() => {
  return display.smAndDown.value && display.height.value > 1.2 * display.width.value;
});


const sheet = ref<SheetType | null>(null);
const layersLoaded = ref(false);
const positionSet = ref(false);
const zooming = ref(false);
const opacity = ref(100);

let zoomTimeout: ReturnType<typeof setTimeout> | null = null;
const backgroundColor = computed(() => theme.global.current.value.colors.surface);
const accentColor = computed(() => theme.global.current.value.colors.primary);
const accentColor2 = computed(() => theme.global.current.value.colors.secondary);
const thumbnailColor = computed(() => theme.global.current.value.colors["surface-light"]);
const highlightColor = computed(() => theme.global.current.value.colors.highlight);
const textColor = computed(() => theme.global.current.value.colors["on-background"]);
const infoSheetTab = ref("");

import { useWtml } from "./composables/useWtmlLoader";
import { orderedTourNames, tourOrder, tourParts, tourThumbnails, type TourName } from "./disembargo";

const wtmls = orderedTourNames.map((name) => {
  return useWtml(tourParts[name].wtmlFile, {
    addLayers: false,
  });
});

let grismImageset: Imageset;
// the grism image's Tell Me More text, from its WTML's Description, as the main images' come from theirs
const grismDescription = ref<string>();
const grismWtml = useWtml(alternateImageAWtml, { addLayers: false });
grismWtml.ready.then(() => {
  grismDescription.value = grismWtml.place.htmlDescription;
  const iset = grismWtml.place.get_studyImageset();
  if (iset) {
    grismImageset = iset;
  }
});

// each main image's portrait framing from its ImageInfo; widthDeg goes from degrees to ZoomLevel units (a ZoomLevel
// is 6x the view height)
orderedTourNames.forEach((name, index) => {
  const info = tourParts[name].info;
  setMainImageFit(wtmls[index], {
    widthDeg: info?.widthDeg === undefined ? undefined : info.widthDeg * 6,
    portraitZoomDeg: info?.portraitZoomDeg,
  });
});
const selectedItem = ref<Thumbnail | null>(null);

import { useFootprint } from "./composables/useFootprint";
import { THEME_COLORS, FOOTPRINT_COLORS } from "./plugins/vuetify";
import { full as jwstFootprint } from "./footprints/jwst_nircam_modules";
import { corners as romanFootprint } from "./footprints/roman_wfi_footprint";
// import { corners as romanSimple } from "./footprints/wfi_simple";
import { corners as hubbleFootprint } from "./footprints/hubble_wfc3_footprint";

const roman = useFootprint({
  id: "roman-footprint",
  label: "Roman",
  footprint: romanFootprint,
  color: THEME_COLORS["roman-secondary-blue"],
  linewidth: 2, // faking the linewidth can leave artifacts
  offsetXDeg: 0,
  offsetYDeg: 0,
  show: false,
});

const jwst = useFootprint({
  id: "jwst-footprint",
  label: "Webb",
  footprint: jwstFootprint,
  color: FOOTPRINT_COLORS.jwst,
  linewidth: 2,
  show: false,
});
const hubble = useFootprint({
  id: "hubble-footprint",
  label: "Hubble",
  footprint: hubbleFootprint,
  color: FOOTPRINT_COLORS.hubble,
  linewidth: 2,
  show: false,
});

import { tourFootprints } from "./footprintObjects";
function hideTourFootprints() {
  tourFootprints.forEach((footprint) => {
    footprint.show = false;
  });
}

import { drawMoon } from "./wwt/moon";
const showMoon = ref(false);

store.waitForReady().then(() => {

  store.applySetting(["showSolarSystem", false]);

  store.addFrameCallback(() => {
    if (roman.show) roman.draw(WWTControl.singleton);
    if (jwst.show) jwst.draw(WWTControl.singleton);
    if (hubble.show) hubble.draw(WWTControl.singleton);
    tourFootprints.forEach((footprint) => {
      if (footprint.show) footprint.draw(WWTControl.singleton);
    });

    if (showMoon.value) {
      const rc = WWTControl.singleton.renderContext;
      const width = rc.width;
      const height = rc.height;
      const centerCoord = store.findRADecForScreenPoint({ x: width / 2, y: height / 2 });

      drawMoon({
        raDeg: centerCoord.ra,
        decDeg: centerCoord.dec,
        opacity: 1,
        renderContext: WWTControl.singleton.renderContext,
      });
    }
  });
});



const topLevelPlaces: Place[] = [];

function setMainImage(index: number) {
  const place = topLevelPlaces[index];
  const imageset = place?.get_backgroundImageset() ?? place?.get_studyImageset();
  if (imageset) {
    store.setForegroundImageByName(imageset.get_name());
  }
}

type Item = Place | ObjectOfInterest;
const currentItem = ref<Item | null>(null);
const mainImageInView = ref(false);

// ?tour=tourB starts on that tour's image: read once at load, left in the url, never written back.
// any other value (?tour=explore, ?tour=none, ...) skips the tour and drops into explore mode
import { useUrlState } from "./composables/useUrlState";
const urlState = useUrlState({ autoUpdate: false, inAddressBar: false, clearOnLoad: false });
const tourFromUrl = ref("");
urlState.track("tour", tourFromUrl);
const startingMode = tourOrder.get(tourFromUrl.value as TourName);
// a shared link (?view=ra,dec,zoom,roll, see useShareView) opens at its view, with the tour closed
import { useShareView } from "./composables/useShareView";
const { sharedView, goToSharedView } = useShareView();
const startTour = sharedView === null && (!urlState.loadedFromUrl.value.includes("tour") || startingMode !== undefined);
if (sharedView) {
  showSplashScreen.value = false;
  conditionalShowPrivacyDialog();
}

type Mode = number;
const mode = ref<Mode>(startingMode ?? 0);
const modeImages: ("A" | "B" | "C" | "D" | "E" | "F")[] = [];
for (const [tour, index] of tourOrder) {
  modeImages[index] = tour[4] as ("A" | "B" | "C" | "D" | "E" | "F");
}
const folder = computed(() => {
  const folder = new Folder();
  wtmls.forEach((wtml, index) => {
    if (imagesLoaded.value[index]) {
      folder.addChildPlace(wtml.place);
    }
  });
  return folder;
});

const INFOBOX_ZOOM_CUTOFF = 40;
const SMALL_LABELS_ZOOM = 40;
let circle: Circle | null = null;
const showOptions = ref(false);
const showCircle = ref(true);
// The visitor's own ticking and unticking of the labels (not a tour step's), remembered in this browser (storedChoice):
// a visit starts with them as the visitor last set them, and closing a tour puts them back that way. On until they
// choose (null)
const LABELS_ON_KEY = "roman-first-images:labelsOn";
let labelsOnChoice = storedChoice(LABELS_ON_KEY);
const showLabels = ref(labelsOnChoice ?? true);
const showCoordinates = ref(false);
// The labels turning on, ticked or by a tour step (step.showLabels), turn the region circle on with them, until
// someone ticks or unticks the circle themselves: from then on their choice stands.
let circleChosenByUser = false;
function circleChosen() {
  circleChosenByUser = true;
}
function labelsChosen(on: boolean | null) {
  labelsOnChoice = !!on;
  storeChoice(LABELS_ON_KEY, labelsOnChoice);
}
watch(showLabels, (on) => {
  if (on && !circleChosenByUser) {
    showCircle.value = true;
  }
});
const showScalebar = ref(false);
const showSlider = ref(false);
const showConstellations = ref(false);
const highlightPlaceFromZoom = computed(() => zoomDeg.value < INFOBOX_ZOOM_CUTOFF);
const showPlaceHighlights = computed(
  () => !showTextSheet.value && currentItem.value !== null && highlightPlaceFromZoom.value,
);
const atTopLevel = computed(() => zoomDeg.value > SMALL_LABELS_ZOOM);

import { useTrackedElements, checkPointContainedByDiv } from "./composables/useTrackedElements";
// no tolerance: the positions are now to a fraction of a pixel, and holding a label until it's a pixel off would bring
// back the hops that unrounding them took away
const _ute = useTrackedElements(store, { pixelTolerance: 0 });

// Offsets are in RA/Dec
// If you pass them to :offset-x, or :offset-y instead
// offset ra will be how left/right the label is offset and
// offset dec will be how up/down the label is offset
interface Offset {
  raOff: number;
  decOff: number;
  rollDeg?: number;
}

type OffsetRecords = Record<string, Offset>;
const offsets = ref<OffsetRecords>({});

function rotateOffsetToScreen(offset: Offset): Offset {
  // Rotate the offset to the screen orientation
  const cosRoll = Math.cos((offset.rollDeg ?? 0) * D2R);
  const sinRoll = Math.sin((offset.rollDeg ?? 0) * D2R);
  return {
    raOff: offset.raOff * cosRoll + offset.decOff * sinRoll,
    decOff: -offset.raOff * sinRoll + offset.decOff * cosRoll,
  };
}

fetch("https://data1.wwtassets.org/noirlab2521/offsets.json")
  .then((response) => response.json())
  .then((data) => {
    const keys = Object.keys(data);
    keys.forEach((key) => {
      const offset = data[key] as Offset;
      // Rotate the offset to the screen orientation
      data[key] = rotateOffsetToScreen(offset);
    });
    offsets.value = data as OffsetRecords;
  })
  .catch((error) => {
    console.error("Error fetching offsets:", error);
  });

const imagesLoaded = ref<boolean[]>(Array(wtmls.length).fill(false));
const showComingSoon = ref(false);
watch(
  imagesLoaded,
  (newValue) => {
    showComingSoon.value = !newValue.some((loaded) => loaded);
  },
  { immediate: true },
);

onMounted(() => {
  if (showWebGL2Warning.value) {
    showSplashScreen.value = false;
    WWTControl.singleton.canvas.setAttribute("hidden", "true");
    WWTControl.singleton.renderOneFrame = function () { };
    return;
  }

  store.waitForReady().then(async () => {
    // window.addEventListener('contextmenu', function(event) {
    //   event.stopImmediatePropagation();
    // }, true);

    const rollAmount = 15;
    window.addEventListener("keydown", (event: KeyboardEvent) => {
      if (event.code === "KeyE") {
        WWTControl.singleton._tilt(-rollAmount, -rollAmount);
      } else if (event.code === "KeyQ") {
        WWTControl.singleton._tilt(rollAmount, rollAmount);
      }
    });

    Promise.all(wtmls.map((wtml) => wtml.ready))
      .then(() => {
        wtmls.forEach((wtml, index) => {
          const children = wtml.places;
          const highlightsFolder = new Folder();
          children?.forEach((item, index) => {
            if (item instanceof Place) {
              if (index === 0) {
                highlightsFolder.addChildPlace(item);
                topLevelPlaces.push(item);
              }
            }
          });

          const length = highlightsFolder.get_children()?.length ?? 0;
          imagesLoaded.value = imagesLoaded.value.map((loaded, i) => (i === index ? length > 0 : loaded));
        });
      })
      .then(() => {
        positionSet.value = true;
        layersLoaded.value = true;
        active.value = true;
        if (sharedView) {
          // onMove picks the image in view (mode), but only gotoTarget (gotoMainImage) would put it in front and
          // show it (WWT's foreground opacity starts at 0), so that's done here once the camera is there
          goToSharedView()?.then(() => {
            onMove();
            mode.value = sharedView.image ?? 0;
            setMainImage(mode.value);
            comparisonsWtml.ready.then(() => {
              if (sharedView.object) {
                const object = objectOfInterestByName(sharedView.object);
                if (object) {
                  selectedObject.value = object;
                  exploring.value = true;
                  showTour.value = true;
                }
              }
              if (sharedView.comparison) {
                showComparison(sharedView.comparison as ComparisonKey);
              }
              if (sharedView.opacity) {
                sliderTowardTopLayer.value = sharedView.opacity;
              }
              store.setForegroundOpacity(opacity.value);
            });
          });
        } else {
          gotoMainImage(mode.value, true);
        }
        // with ?splash=false there's no splash to close, so the tour starts here. Not when the splash was shown
        // and closed before loading finished: its buttons have already chosen tour or explore
        if (splashSkipped) {
          showTour.value = startTour;
        }
      });

    store
      .loadImageCollection({
        url: "bg.wtml",
        loadChildFolders: false,
      })
      .then((bgFolder) => {
        const children = bgFolder.get_children();
        if (children !== null) {
          const item = children[0];
          if (item instanceof Imageset) {
            store.setBackgroundImageByName(item.get_name());
          }
        }
      });

    updateClosestPlace();
  }).then(() => {
    // only create users if the app successfully loads
    createUserEntry();
    initializePrompt();
  });
});

function findClosest(items: Item[]): Item | null {
  let closest = currentItem.value;
  let closestDist = closest === null ? null : distanceFromCenter(closest);

  items.forEach((item) => {
    const dist = distanceFromCenter(item);
    if (!isNaN(dist) && (closestDist === null || dist < closestDist)) {
      closest = item;
      closestDist = dist;
    }
  });

  return closest !== null && itemInView(closest) ? closest : null;
}

const closestItem = ref<Item | null>(null);
function updateClosestPlace() {
  currentItem.value = findClosest(atTopLevel.value ? topLevelPlaces : currentObjectsOfInterest.value);
  closestItem.value = currentItem.value;
}

const forceShowCircle = ref(false);
const _onMarkerHover = (place: Place, show: boolean) => {
  forceShowCircle.value = show;
  currentItem.value = show ? place : closestItem.value;
};

function updateCircle(item: Item | null) {
  if (!highlightPlaceFromZoom.value || item === null) {
    if (!forceShowCircle.value) {
      circle?.set_opacity(0);
      return;
    }
  }

  if (circle === null) {
    circle = new Circle();
    circle.set_id("infobox");
    circle.set_lineWidth(3);
    circle.set_lineColor(THEME_COLORS["roman-accent-red"]);
    circle.set_skyRelative(true);
    store.addAnnotation(circle);
  }

  circle.set_opacity(showCircle.value ? 1 : 0);
  if (item === null) {
    return;
  }
  if (item instanceof Place) {
    circle.setCenter(item.get_RA() * 15, item.get_dec());
    circle.set_radius(item.angularSize);
  } else {
    circle.setCenter(item.view.raDeg, item.view.decDeg);
    circle.set_radius(item.radius ?? 0.9 * item.view.zoomDeg / 12);
  }
}

import { copyPlace, zoomLevelForPlace } from "./wwt-hacks";
// the title bar's image menu: the visitor sending the camera to an image, so an open tour closes if it's another
// image's (see visitorMovedCamera)
function goToImageFromMenu(index: Mode) {
  visitorMovedCamera.value = true;
  updateTourImageTracking(index, mode.value);
  updateImageListTracking(index);
  gotoMainImage(index, true);
}

function gotoMainImage(index: Mode, instant = false) {
  const item = copyPlace(topLevelPlaces[index]);
  item.set_zoomLevel(zoomLevelForPlace(item, mainImageFit(wtmls[index])) * 1.0);
  store.gotoTarget({
    place: item,
    noZoom: false,
    instant,
    trackObject: false,
  });
}

function wwtSmallestFov() {
  const renderContext = WWTControl.singleton.renderContext;
  const fovH = renderContext.get_fovAngle() * D2R;
  const fovW = (fovH * renderContext.width) / renderContext.height;
  return Math.min(fovW, fovH);
}



function distanceFromCenter(item: Item): number {
  if (item instanceof Place) {
    return distance(item.get_RA() * H2R, item.get_dec() * D2R, raRad.value, decRad.value);
  } else {
    return distance(item.view.raDeg * D2R, item.view.decDeg * D2R, raRad.value, decRad.value);
  }
}

function itemInView(item: Item, fraction = 0.0): boolean {
  // checks if the center of place is in the current field of view
  // Assume the Zoom level corresponds to the size of the image
  // fraction is ~fraction of the place that must be in the current FOV
  // by default, allow 1/2 of the place to be visible and still be considered in view
  if (item == null) {
    return false;
  }

  const isPlace = item instanceof Place;
  const iset = isPlace ? (item.get_studyImageset() ?? item.get_backgroundImageset()) : null;
  if (isPlace && iset == null) {
    return false;
  }

  let dist = distanceFromCenter(item);
  const fov = isPlace ? (item.get_zoomLevel() / 6) * D2R : 0;
  const curFov = wwtSmallestFov();

  dist += (fraction - 0.5) * fov;
  return dist < curFov / 2;
}

function handleSelection(item: Thumbnail, selection: ItemSelectionType, instant = selection === "dblclick") {
  if (item instanceof Imageset) {
    store.setForegroundImageByName(item.get_name());
  } else if (item instanceof Place) {
    const index = topLevelPlaces.indexOf(item);
    if (index !== -1) {
      setMainImage(index);
      updateTourImageTracking(index, mode.value);
    }

    if (selection !== "folder") {
      // the visitor sending the camera to an image (clicking its label on the sky), so an open tour closes if it's
      // another image's (see visitorMovedCamera)
      visitorMovedCamera.value = true;
      // a main image goes through gotoMainImage so it gets the same portrait framing as everywhere else
      if (index !== -1) {
        gotoMainImage(index, instant);
      } else {
        store.gotoTarget({
          place: item,
          noZoom: false,
          instant,
          trackObject: true,
        });
      }
    }
  }

  selectedItem.value = item;
}

const ready = computed(() => layersLoaded.value && positionSet.value);

/* `isLoading` is a bit redundant here, but it could potentially have independent logic */
const isLoading = computed(() => !ready.value);

const infoFraction = 34;

import { useAppLayout } from "./composables/useAppLayout";
const { isMobile, isiOS, sidePanel, viewportWidth, viewportHeight } = useAppLayout();
// The side drawer (sidePanel): 30% of the window, whatever it holds (the tour, an object's card or the info sheet).
// (infoFraction, 34, is still the bottom drawer's info sheet height.) It holds the controls too, at its bottom, under
// the content (#side-controls). With the tour, their room is kept whether they're open or not, so its Back/Next row
// stays put; the info sheet has nothing like that, so it takes the whole height with them closed
const SIDE_DRAWER_FRACTION = 30;
const sideDrawerWidth = computed(() => Math.round((viewportWidth.value * SIDE_DRAWER_FRACTION) / 100));
const controlsInSideDrawer = computed(
  () => sidePanel.value && (tourNotFloating.value || showTextSheet.value) && showOptions.value && !hideUI.value,
);
// Where the drawer runs along the bottom, it holds the tour card (a step's text or an object's card), or the info
// sheet; the controls are an overlay above it there (controlsOverlay). The card is a fixed height, so the drawer
// never changes with what a step says, only with what's open. The card holds a set number of lines of text (a step
// that runs over scrolls, which is the cue to cut it): 3 for a tour step, and 5 for an object's card, its title and
// four lines of description. An object's card has no Back/Next row, so no room for one.
// Everything scales with --default-font-size, so this mirrors its clamp(0.9rem, min(1.7vh, 1.7vw), 1.1rem).
const optionsDocked = computed(() => !sidePanel.value);
const [defineControls, reuseControls] = createReusableTemplate();
const [defineInfoPages, reuseInfoPages] = createReusableTemplate();
const fontPx = computed(() => Math.min(17.6, Math.max(14.4, 0.017 * Math.min(viewportWidth.value, viewportHeight.value))));
const objectCardOpen = computed(() => !!selectedObject.value);
const cardTextLines = computed(() => (objectCardOpen.value ? 5 : 3));
// the text is 1.5 lines per font size, plus its 2px bottom padding
const textHeight = computed(() => cardTextLines.value * 1.5 * fontPx.value + 2);
// The panels' height: the info sheet, or the tour card
const panelsHeight = computed(() => {
  // the grab strip (or, with a mouse, the top padding) 26px; the text; the 8px gap and 28px Back/Next row, where
  // there is one (showTourControls); and 12px bottom padding. In the bar layout the strip is the drawer's own
  // (DRAWER_TOP), above the card
  const cardHeight = (barLayout.value ? 0 : 26) + textHeight.value + (showTourControls.value ? 8 + 28 : 0) + 12;
  let height = 0;
  if (showTextSheet.value) {
    // nothing in the drawer while the "i" pages are up as an overlay over it (infoOverlay)
    height = infoOverlay.value ? 0 : (viewportHeight.value * infoFraction) / 100;
  } else if (tourNotFloating.value) {
    height = cardHeight;
  }
  // With nothing in it the drawer is closed, but it still mustn't be given 0: Vuetify then sets no height at all, the
  // drawer falls back to its CSS height: 100%, and since Vuetify also animates height, it balloons to the full screen
  // as it slides away and shrinks back from it as it slides in -- a bounce on every close and reopen. So it keeps the
  // tour card's height, the size it most often opens at; closed, it takes no room, so this only sets its size as it
  // slides. (Not in the bar layout, where the drawer never closes and empty panels are just 0: the strip and the
  // bar are still there.)
  if (height === 0 && !barLayout.value) {
    height = cardHeight;
  }
  return height;
});
// In the bar layout the drawer is always there: its 2px edge and swipe strip, the panels unless it's collapsed, and
// the bar. Rounded up, so the sub-pixel heights inside always fit. The strip is 24px with nothing showing above the
// bar (collapsed, or no panel on: drawerShut), a target that's easy to reach from the bottom of the screen; 14px
// with a panel open, where it's in the way of the panel (#drawer-grab, .drawer-shut)
const DRAWER_TOP = computed(() => 2 + (drawerShut.value ? 24 : 14));
// The bar fits its buttons with a few px above and below (38px for the 28px buttons on phones, up to 600px wide, the
// CSS breakpoint where they shrink; 48px for the 40px ones wider), plus the buttons' names under them (.bar-label) and
// the gap above them: 16px on phones, 19px wider. Passed to the CSS as --bar-height
const barHeight = computed(() => (viewportWidth.value <= 600 ? 38 + 16 : 48 + 19));
const drawerHeight = computed(() => {
  if (!barLayout.value) {
    return Math.ceil(panelsHeight.value);
  }
  return Math.ceil(DRAWER_TOP.value + (drawerCollapsed.value ? 0 : panelsHeight.value) + barHeight.value);
});

// Phones and tablets, where the drawer runs along the bottom: it's always there, with a swipe strip at its top and a
// bar of buttons at its bottom that turn its panels on and off (barTour, barControls, barInfo). Swiping down
// collapses it to the strip and the bar and keeps what's on, so swiping up brings that back; with nothing on, it
// brings up the tour. The card, the controls and the info sheet keep their X's too, for anyone who doesn't think to
// press a button again to close what it opened.
const barLayout = computed(() => !sidePanel.value && !hideUI.value);
const drawerCollapsed = ref(false);
const drawerHasPanels = computed(() => showTextSheet.value || tourNotFloating.value);
// nothing showing above the bar: collapsed, or with no panel on
const drawerShut = computed(() => drawerCollapsed.value || !drawerHasPanels.value);
function expandDrawer() {
  drawerCollapsed.value = false;
  // (not a tour that's greyed out: buttonDisabled, as for a tour still to come)
  if (!drawerHasPanels.value && !buttonDisabled("tour")) {
    showTour.value = true;
  }
}
function collapseDrawer() {
  if (drawerHasPanels.value) {
    drawerCollapsed.value = true;
  }
}
function toggleDrawerCollapsed() {
  if (drawerCollapsed.value || !drawerHasPanels.value) {
    expandDrawer();
  } else {
    collapseDrawer();
  }
}
// Tour: shows the tour, or with it showing turns it off. Over an object's card it goes back to the tour's step.
function barTour() {
  // a disabled button shouldn't reach here, but a touch browser can still deliver a long-press's click
  if (buttonDisabled("tour")) {
    return;
  }
  const showing = !drawerCollapsed.value && !showTextSheet.value && !showImagePicker.value && showTour.value;
  showImagePicker.value = false;
  drawerCollapsed.value = false;
  sheet.value = null;
  if (selectedObject.value) {
    exploring.value = false;
    back();
    showTour.value = true;
    return;
  }
  showTour.value = !showing;
}
// Controls: shows the controls' overlay (over the sky, with the tour or About Image still in the drawer if it's on),
// or with it showing turns it off. It isn't in the drawer, so it leaves the drawer collapsed or not as it was. Only
// the "i" pages close for it, as their overlay would cover it
function barControls() {
  const showing = controlsOverlay.value;
  showImagePicker.value = false;
  if (generalInfoOpen.value) {
    sheet.value = null;
  }
  showOptions.value = !showing;
}
// Info: the info sheet, which has the drawer to itself, or with it showing back to what was on before
function barInfo() {
  const showing = !drawerCollapsed.value && !showImagePicker.value && generalInfoOpen.value;
  showImagePicker.value = false;
  drawerCollapsed.value = false;
  if (showing) {
    sheet.value = null;
  } else {
    openInfoSheet("");
  }
}
// About Image (the lightbulb): the info sheet's Tell Me More face, which also has the drawer to itself
function barTellMeMore() {
  const showing = !drawerCollapsed.value && !showImagePicker.value && tellMeMoreOpen.value;
  showImagePicker.value = false;
  drawerCollapsed.value = false;
  if (showing) {
    sheet.value = null;
  } else {
    openInfoSheet("tell-me-more");
  }
}
// Images: the image picker, or with it showing closes it. Opening it closes the info sheet, as the other buttons
// close the picker: otherwise the "i" pages' overlay would stay open under it, and come back when it closed
function barImages() {
  if (!showImagePicker.value) {
    sheet.value = null;
  }
  showImagePicker.value = !showImagePicker.value;
}

// the info sheet and the docked tour share the drawer; the floating tour doesn't use it
const drawerOpen = computed({
  get: () =>
    !showSplashScreen.value && (barLayout.value || showTextSheet.value || tourNotFloating.value),
  // Vuetify's swipe-to-close on the drawer closes the tour (or the info sheet). In the bar layout the drawer has no
  // swipe of its own (touchless): its strip collapses it instead.
  set: (open: boolean) => {
    if (!open) {
      showTextSheet.value = false;
      showTour.value = false;
    }
  },
});

/* This lets us inject component data into element CSS */
const cssVars = computed(() => {
  return {
    "--accent-color": accentColor.value,
    "--accent-color-2": accentColor2.value,
    "--thumbnail-color": thumbnailColor.value,
    "--tour-width": `${infoFraction}vw`,
    "--drawer-bottom-height": `${drawerHeight.value}px`,
    "--bar-height": `${barHeight.value}px`,
    "--tour-max-width": "500px",
  };
});

/**
  Computed flags that control whether the relevant dialogs display.
  The `sheet` data member stores which sheet is open, so these are just
  computed wrappers around modifying/querying that which can be used as
  dialog v-model values
*/
const showTextSheet = computed({
  get() {
    return sheet.value === "text";
  },
  set(_value: boolean) {
    selectSheet("text");
  },
});

const showVideoSheet = computed({
  get() {
    return sheet.value === "video";
  },
  set(value: boolean) {
    if (value === (sheet.value === "video")) {
      return;
    }
    selectSheet("video");
  },
});

/**
  This is convenient if there's any other logic that we want to run
  when the splash screen is closed
*/
function closeSplashScreen(selection: "tour" | "explore") {
  showSplashScreen.value = false;
  showTour.value = (selection === "tour");
  // exploring starts with the image picker, so the visitor chooses where to go; that first choice jumps straight
  // there rather than flying (pickImage)
  showImagePicker.value = (selection === "explore");
  firstPickInstant = (selection === "explore");
  if (selection === "explore") {
    openControlsForExplore();
  }
  // has the user responded to the opt out? if not, show the privacy dialog
  conditionalShowPrivacyDialog();
}

function selectSheet(sheetType: SheetType | null) {
  if (sheet.value === sheetType) {
    sheet.value = null;
    nextTick(() => {
      blurActiveElement();
    });
  } else {
    sheet.value = sheetType;
  }
}

function onMove() {
  // a NaN camera says nothing about where the view is, so leave things as they were rather than count every
  // image as out of view (which closes the tour). See patchSlewMover in wwt-hacks.ts for how WWT produced one
  if (Number.isNaN(raRad.value) || Number.isNaN(decRad.value)) {
    return;
  }

  selectedObjectInView.value = (selectedObject.value !== null) && objectInView(selectedObject.value);

  // of the images in view, the main one is the one whose center is nearest the center of the view
  let index = -1;
  let nearest = Infinity;
  topLevelPlaces.forEach((place, i) => {
    if (!placeInView(place)) {
      return;
    }
    const dist = distanceFromCenter(place);
    if (dist < nearest) {
      index = i;
      nearest = dist;
    }
  });
  if (index !== -1) {
    mode.value = index;
    mainImageInView.value = true;
  } else {
    mainImageInView.value = false;
  }
  updateClosestPlace();
}

function onZoomChange(newZoom: number, oldZoom: number) {
  zooming.value = Math.abs((newZoom - oldZoom) / oldZoom) > 0.01;
  updateClosestPlace();
  if (zooming.value) {
    zoomTimeout = setTimeout(() => {
      zooming.value = false;
    }, 100);
  } else if (zoomTimeout) {
    clearTimeout(zoomTimeout);
  }
}

// TODO: This is not great for performance.
watch(raRad, (_ra: number) => onMove());
watch(decRad, (_dec: number) => onMove());
watch(zoomDeg, onZoomChange);
// zooming changes which images are in view (and so the main one) as much as panning does
watch(zoomDeg, () => onMove());
watch(showCircle, (_show: boolean) => {
  updateCircle(selectedObject.value);
});
watch(showConstellations, (show: boolean) => {
  store.applySetting(["showConstellationFigures", show]);
  store.applySetting(["showConstellationLabels", show]);
});
watch(mode, (newMode: Mode, oldMode: Mode) => {
  opacity.value = 100;
  const place = topLevelPlaces[newMode];
  const iset = place.get_studyImageset();
  if (iset) {
    store.setForegroundImageByName(iset.get_name());
  }
  // a comparison belongs to its image. The image picker takes it down itself (pickImage), but the title's menu and the
  // labels on the sky only move the camera, and the old image's comparison stayed up, the comparison picker showing it
  // in place of "Choose comparison"
  const shown = shownComparison.value;
  if (shown && !(currentImageInfo.value?.comparisons ?? []).includes(shown)) {
    showComparison(null);
  }
});

function updateTourImageTracking(newMode: Mode, oldMode: Mode) {
  const oldImage = modeImages[oldMode];
  const newImage = modeImages[newMode];

  const tourTime = tourTimer.getTotalTime();
  tourTimes[oldImage] = (tourTimes[oldImage] ?? 0) + tourTime;
  tourTimer.reset();

  const imageTime = imageTimer.getTotalTime();
  imageTimes[oldImage] = (imageTimes[oldImage] ?? 0) + imageTime;
  imageTimer.reset();

  imageSelectedCounts[newImage] = (imageSelectedCounts[newImage] ?? 0) + 1;
}

function updateImagePickerTracking(mode: Mode) {
  const image = modeImages[mode];
  imageSelectedPickerCounts[image] = (imageSelectedPickerCounts[image] ?? 0) + 1;
}

function updateImageListTracking(mode: Mode) {
  const image = modeImages[mode];
  imageSelectedListCounts[image] = (imageSelectedListCounts[image] ?? 0) + 1;
}

watch(opacity, store.setForegroundOpacity);

// tour //
import { useTour } from "./composables/useTour";
import { tourTitles, comparisons, comparisonsWtmlFile, type ComparisonKey } from "./disembargo";
import { comparisonDescription, comparisonOpacity, comparisonPlace, flyToComparison, flyToView, mainImageFit, setComparisonsWtml, setMainImageFit, shownComparison, showComparison, type ObjectOfInterest } from "./tour/tourActions";
import type { SliderEndOption } from "./components/SliderEndPicker.vue";
import { alternateImageAWtml } from "./tourIndex";

// The top slider, from 0 (the image underneath) to 1 (the layer on top fully shown). With a comparison up it fades
// the comparison over Roman (comparisonOpacity), otherwise Roman over the all-sky background (opacity, 0-100).
const sliderTowardTopLayer = computed({
  get: () => (shownComparison.value ? comparisonOpacity.value : opacity.value / 100),
  set: (value: number) => {
    if (shownComparison.value) {
      comparisonOpacity.value = value;
    } else {
      opacity.value = value * 100;
    }
  },
});


const comparisonsWtml = useWtml(comparisonsWtmlFile, { onNewLayer: (layer) => layer.set_opacity(0) });
setComparisonsWtml(comparisonsWtml);

const showTour = ref(false);
const objectsOfInterest = orderedTourNames.map((name) => tourParts[name].objectsOfInterest);
// a tour not released yet (TourPart.unreleased) is only its intro and where-next: Next and Back pass over the rest
const tours = orderedTourNames.map((name, index) =>
  useTour<TourStepOptions, TourSetup>({
    steps: tourParts[name].create(wtmls[index]),
    skip: (step) => !!tourParts[name].unreleased && step.id !== "intro" && step.id !== "where-next",
  }),
);
const currentTour = computed(() => tours[mode.value]);
const currentObjectsOfInterest = computed(() => objectsOfInterest[mode.value] ?? []);
const currentTourName = computed(() => orderedTourNames[mode.value]);
const currentTourTitle = computed(() => tourTitles.get(currentTourName.value) ?? "");
const currentImageInfo = computed(() => tourParts[currentTourName.value].info);
const { height, width, smAndDown } = useDisplay();
const resetBeforeNext = ref(false);

function objectOfInterestByName(name: string): ObjectOfInterest | null {
  return currentObjectsOfInterest.value.find(object => object.name === name) ?? null;
}

/** app tracking setup */
const active = ref(false);
const appTime = createTrackingTimer({ active });
const tourActive = computed(() => active.value && showTour.value && currentTour.value != null);
const tourTimer = createTrackingTimer({ active: tourActive });
const imageActive = computed(() => active.value && store.foregroundImageset !== null);
const imageTimer = createTrackingTimer({ active: imageActive });

type TrackingImage = typeof modeImages[number];
type TrackingRecord<T> = Partial<Record<TrackingImage, T>>;
let tourSteps: TrackingRecord<string[]> = {};
if (currentTour.value && showTour.value) {
  tourSteps[modeImages[mode.value]] = [currentTour.value.stepID.value];
}
let tourObjectsOfInterest: TrackingRecord<string[]> = {};
let tourComparisonImages: TrackingRecord<string[]> = {};
let tourTimes: TrackingRecord<number> = {};
let imageTimes: TrackingRecord<number> = {};
let imageSelectedCounts: TrackingRecord<number> = {};
let imageSelectedPickerCounts: TrackingRecord<number> = {};
let imageSelectedListCounts: TrackingRecord<number> = {};

const tourStepIDs = tours.map(tour => tour.stepID);
tourStepIDs.forEach((idRef, index) => {
  watch(idRef, (newID: string) => {
    const image = modeImages[index];
    const steps = tourSteps[image];
    if (steps != null) {
      steps.push(newID);
    } else {
      tourSteps[image] = [newID];
    }
  });
});

function resetTrackingData() {
  appTime.reset();
  tourTimer.reset();
  imageTimer.reset();
  tourSteps = {};
  tourObjectsOfInterest = {};
  tourComparisonImages = {};
  tourTimes = {};
  imageTimes = {};
  imageSelectedCounts = {};
  imageSelectedPickerCounts = {};
  imageSelectedListCounts = {};
}

function getTrackingData() {
  console.log("getTrackingData called");
  console.log("appTime.getTotalTime():", appTime.getTotalTime());
  const data = {
    app_time_ms: appTime.getTotalTime(),
    initial_image: startingMode ?? 0,
  };

  updateTourImageTracking(mode.value, mode.value);

  const empty = [];
  for (const t of modeImages) {
    const img = t.toLowerCase();
    data[`tour_${img}_steps`] = tourSteps[t] ?? empty;
    data[`tour_${img}_objects_of_interest`] = tourObjectsOfInterest[t] ?? empty;
    data[`tour_${img}_comparison_images`] = tourComparisonImages[t] ?? empty;
    data[`tour_${img}_time_ms`] = tourTimes[t] ?? 0;
    data[`image_${img}_time_ms`] = imageTimes[t] ?? 0;
    data[`image_${img}_selected_count`] = imageSelectedCounts[t] ?? 0;
    data[`image_${img}_selected_picker_count`] = imageSelectedPickerCounts[t] ?? 0;
    data[`image_${img}_selected_list_count`] = imageSelectedListCounts[t] ?? 0;
  }

  return data;
}


// The visitor moving the image out of view closes the tour; a tour step's own camera move never does, even one
// that looks away from the image. So this tracks who moved the camera last: set when the visitor presses or
// scrolls on the sky (on the WorldWideTelescope element), presses one of WWT's keyboard pan/zoom keys, or sends the
// camera to an image themselves (its label on the sky, or the title bar's menu), cleared whenever a tour step runs.
// Another image's tour never opens by itself: the tour closes, and the tour button opens the new one. Not "is the pointer down": WWT keeps easing the view after a drag is released (in a
// quick flick, about 40% of the pan came after mouse-up), so the image often leaves the view only once the
// button is already up.
const visitorMovedCamera = ref(false);
// the same keys useWWTKeyboardControls listens for (on window), read from its settings so they can't drift apart
window.addEventListener("keydown", (event) => {
  const moves = keyboardControls.actionTypes.some((action) => keyboardControls[action].some((key) => key.matches(event)));
  if (moves) {
    visitorMovedCamera.value = true;
  }
});
// only a step of the same tour running counts; when the main image changes, currentTour switches to another tour
// whose step index may differ, and that's the visitor's move, not a tour's
watch(() => [currentTour.value, currentTour.value?.stepIndex.value] as const, ([tour], [oldTour]) => {
  if (tour === oldTour) {
    visitorMovedCamera.value = false;
  }
});
// "Out of view" means the tour's image is no longer the main one: either no image is in view, or another image
// is now nearer the center (mode changed). Checking only for no image in view missed panning across to a
// neighboring image, where both are in view along the way and the open card switched to the neighbor's tour.
watch([mainImageInView, mode], ([inView, newMode], [, oldMode]) => {
  if (visitorMovedCamera.value && (!inView || newMode !== oldMode)) {
    showTour.value = false;
  }
  sheet.value = null;
  if (newMode === 1) {
    alternateImageA.value = false;
  }
});

const isPortrait = computed(() => height.value >= width.value);
// Below this the tour docks in the side drawer rather than floating at the bottom left, where it would run into the
// controls panel under the button column. Measured over every step of every tour, with the panel at its tallest
// (Adjust Image's sliders open): at this height the panel ends at y = ~684 and the tallest floating card is ~172px,
// leaving a 16px gap. The text grows with the window from ~847px tall (--default-font-size), and both with it, so
// the gap only closes ~0.6px for each px lower. (With the sliders closed, ~819 would do.) Taller tour text, or another
// row in the panel, would need it raised.
const ROOMY_LANDSCAPE_MIN_HEIGHT = 882;
const shortViewport = computed(() => height.value < ROOMY_LANDSCAPE_MIN_HEIGHT);
const isRoomyLandscape = computed(
  () =>
    !isPortrait.value &&
    !smAndDown.value &&
    !shortViewport.value,
);

const tourNotFloating = computed(
  () =>
    showTour.value && !showTextSheet.value &&
    !isRoomyLandscape.value,
);
const tourFloating = computed(() => showTour.value && !showTextSheet.value && isRoomyLandscape.value);

// reset tour related settings that need to be cleared at the start of a tour
function resetForTour() {
  showSlider.value = false;
  showOptions.value = false;
  roman.show = false;
  jwst.show = false;
  hubble.show = false;
  if (!shownComparison.value) {
    opacity.value = 100;
  }
  // off, which also puts brightness and contrast back to 100% (its watcher)
  showBrightnessContrast.value = false;
}

// closing the tour takes down whatever it put up
function cleanupTour() {
  showComparison(null);
  selectedObject.value = null;
  hideTourFootprints();
}

watch(showTour, (open) => {
  if (open) {
    // opened by clicking an object: show the object, don't run the step's camera move
    if (selectedObject.value === null) {
      exploring.value = false;
      visitorMovedCamera.value = false;
      // the tour starts fresh, then its step sets itself up (and the settings watcher applies what the step declares)
      resetForTour();
      // and the comparison picker and coordinates go off for the tour. (Here rather than in resetForTour, which picking
      // an image runs too, where they should stay as they were.)
      showComparisonPicker.value = false;
      showCoordinates.value = false;
      // after an image switch its tour starts from the intro
      const step = restartTour ? 0 : (currentTour.value?.stepIndex.value ?? 0);
      restartTour = false;
      currentTour.value?.goToStep(step, {
        force: true,
        // step 0 opens the tour, so it plays out; any later step snaps to where it ends
        instant: step !== 0,
      });
    }
  } else {
    cleanupTour();
    // the camera stays where it is, and the labels go back to as the visitor last set them (on, if they never have),
    // whatever the tour's steps did with them
    cancelMove();
    showLabels.value = labelsOnChoice ?? true;
    // closing the tour is the other way into exploring
    openControlsForExplore();
  }
});

// the tour button toggles whether the tour is showing: the info sheet hides the tour, so with it open the tour is "off" and the button closes the sheet and turns the tour on
function toggleTour() {
  // as barTour
  if (buttonDisabled("tour")) {
    return;
  }
  if (showTextSheet.value) {
    sheet.value = null;
    showTour.value = true;
    return;
  }
  if (selectedObject.value) {
    exploring.value = false;
    back();
    showTour.value = true;
    return;
  }
  showTour.value = !showTour.value;
}

// a clicked object of interest takes over the tour sheet, opening it if needed
const selectedObject = ref<ObjectOfInterest | null>(null);
const selectedObjectInView = ref<boolean>(false);
// an object's comparisons, one key or several, as a list
function objectComparisons(object: ObjectOfInterest | null) {
  const keys = object?.comparisons ?? [];
  return Array.isArray(keys) ? keys : [keys];
}
function objectForComparison(key: ComparisonKey): ObjectOfInterest | null {
  for (const objects of Object.values(objectsOfInterest)) {
    for (const object of objects) {
      if (object.comparisons && object.comparisons.includes(key)) {
        return object;
      }
    }
  }
  return null;
}

const selectedObjectComparisons = computed(() => objectComparisons(selectedObject.value));
watch(selectedObject, (object: ObjectOfInterest | null) => {
  if (object != null) {
    const image = modeImages[mode.value];
    const objects = tourObjectsOfInterest[image];
    if (objects) {
      objects.push(object.name);
    } else {
      tourObjectsOfInterest[image] = [object.name];
    }
  }
  updateCircle(object);
});


// an object clicked while the tour is closed opens on its own, with no way back into the tour
const exploring = ref(false);

// the comparison list flashes up the first time an object with several is clicked, and not again
let objectSelectBeenPreviewed = false;
function selectObject(object: ObjectOfInterest) {
  showComparison(null);
  drawerCollapsed.value = false;
  selectedObject.value = object;
  visitorMovedCamera.value = false;
  flyToView(object.view, 2);
  // its first comparison shown over Roman (with startOnRoman, there to slide to), and the list flashed up if there's more
  const comps = objectComparisons(object);
  if (comps.length) {
    showComparison(comps[0], !object.startOnRoman);
  }
  if (comps.length > 1 && !objectSelectBeenPreviewed) {
    objectSelectBeenPreviewed = true;
    previewSliderList();
  }
  // the tour sheet is hidden while the info sheet is up
  sheet.value = null;
  if (!showTour.value) {
    exploring.value = true;
  }
  showTour.value = true;
}

// the sheet is showing a page over the tour step: an object's card
const onPage = computed(() => !!selectedObject.value);


// up one level: back to the tour step, set up again
function back() {
  selectedObject.value = null;
  showComparison(null);
  currentTour.value?.goToStep(currentTour.value.stepIndex.value);
  resetBeforeNext.value = true;
}


// An object's card is only useful beside its label, so it goes when the label does: once the object is off the
// screen (the same test the labels hide by, in useTrackedElements), zoomed out past where labels show, or the
// Labels checkbox is unticked. Nothing
// comes up in its place; a card only ever shows for a label someone clicked.
const mainContent = useTemplateRef<HTMLElement>("mainContent");
function onScreen(object: ObjectOfInterest): boolean {
  const point = store.findScreenPointForRADec({ ra: object.view.raDeg, dec: object.view.decDeg });
  return checkPointContainedByDiv(point, mainContent.value?.getBoundingClientRect() ?? null);
}

// opened from a label with the tour closed, the sheet closes again (fading out); in the tour, the sheet goes back
// to the step's text, without re-running the step, whose camera move would undo the user's own. The comparison up
// goes with it.
function dismissSelectedObject() {
  if (exploring.value) {
    showTour.value = false;
  }
  showComparison(null);
  selectedObject.value = null;
}

// the sheet's X, the same on every layout: an object's card is dismissed (back to the tour, if it was opened from
// one), and a tour step closes the tour
function closeSheet() {
  if (selectedObject.value) {
    dismissSelectedObject();
    return;
  }
  showTour.value = false;
}

// the tour's last step (not a page over it): Close takes Next's place
const onLastTourStep = computed(() => {
  const tour = currentTour.value;
  return !!tour && !onPage.value && tour.onLastStep.value;
});

// on a card over the step the bottom row has nothing in it
const showTourControls = computed(() => !onPage.value);

// The slider's two pickers: on the left what's underneath, on the right what fades in over it. A tour step can say
// what each offers (sliderLeft, sliderRight); otherwise the left offers the all-sky background and Roman, and the
// right the comparisons on offer (Roman only if a step's sliderRight names it). Neither list changes with what's
// picked at the other end. Roman at both ends compares nothing, so the slider is greyed out until one end changes.
// (Only the all-sky background so far: another would also need the background imageset switched when it's picked.)
const ALL_SKY = "all-sky";
const ROMAN = "roman";

// the step whose slider settings apply: the tour's current one, unless an object's card is over it
const sliderStep = computed(() => (showTour.value && !onPage.value ? currentTour.value?.stepContent.value : undefined));
const objectCardComparisons = computed(() => (selectedObject.value ? selectedObjectComparisons.value : null));

// with only Roman on the right, Roman on the left would compare nothing, so the left offers just the background
const sliderLeftChoices = computed<SliderLeftChoice[]>(
  () => sliderStep.value?.sliderLeft ?? (offeredComparisons.value.length ? [ALL_SKY, ROMAN] : [ALL_SKY]),
);
// an open object's card offers its comparisons; Roman is offered on the right only when a step's sliderRight names it
const sliderRightChoices = computed<SliderRightChoice[]>(() => {
  if (objectCardComparisons.value) {
    return objectCardComparisons.value;
  }
  return sliderStep.value?.sliderRight ?? sliderStep.value?.comparisons ?? [];
});
// the comparisons the right offers
const contextComparisons = computed(() => sliderRightChoices.value.filter((choice): choice is ComparisonKey => choice !== ROMAN));
// any comparison on offer, or already up from elsewhere (a step's setup or Tell Me More can put one up)
const offeredComparisons = computed<ComparisonKey[]>(() => {
  const keys = contextComparisons.value;
  const shown = shownComparison.value;
  return shown && !keys.includes(shown) ? [...keys, shown] : keys;
});

// A comparison's footprint color, by the telescope its names mention. (Its key's tag isn't a reliable guide: not
// every key ends in -hst or -jwst.) Other telescopes have no footprint, so no color.
function comparisonColor(key: ComparisonKey): string | undefined {
  const comparison = comparisons[key];
  const names = `${comparison?.name ?? ""} ${comparison?.shortName ?? ""}`.toLowerCase();
  if (names.includes("hubble")) {
    return FOOTPRINT_COLORS.hubble;
  }
  if (names.includes("webb") || names.includes("jwst")) {
    return FOOTPRINT_COLORS.jwst;
  }
  return undefined;
}

// a choice as a picker option; the label on the slider has its text in the telescope's footprint color (gray without
// one) and a gray border, except Roman's, which is blue like its text
function sliderOption(choice: SliderLeftChoice | SliderRightChoice): SliderEndOption {
  if (choice === ALL_SKY) {
    return { value: ALL_SKY, label: "All-Sky" };
  }
  if (choice === ROMAN) {
    return { value: ROMAN, label: "Roman", color: THEME_COLORS["roman-secondary-blue"], borderColor: THEME_COLORS["roman-secondary-blue"] };
  }
  return { value: choice, label: comparisons[choice]?.shortName ?? choice, color: comparisonColor(choice) };
}

// each list, plus whatever its end is on if that isn't in it (so the end always has a label)
const sliderBottomOptions = computed<SliderEndOption[]>(() => {
  const choices = sliderLeftChoices.value;
  return (choices.includes(sliderBottom.value) ? choices : [...choices, sliderBottom.value]).map(sliderOption);
});
const sliderTopOptions = computed<SliderEndOption[]>(() => {
  const choices = sliderRightChoices.value;
  const top = sliderTop.value as SliderRightChoice;
  return (choices.includes(top) ? choices : [...choices, top]).map(sliderOption);
});

// on the right: Roman, or the comparison that's up. A comparison picked here comes up fully shown.
const sliderTop = computed({
  get: () => shownComparison.value ?? ROMAN,
  set: (value: string) => showComparison(value === ROMAN ? null : (value as ComparisonKey), true),
});
// on the left
const sliderBottom = ref<SliderLeftChoice>(ALL_SKY);
const sliderComparesNothing = computed(() => sliderBottom.value === ROMAN && sliderTop.value === ROMAN);

// Roman's strength follows the two ends: under a comparison, full with Roman on the left and hidden with the
// background there (the comparison fades over the background alone); on top, the slider sets it, starting full; at
// both ends, full.
watch([sliderBottom, shownComparison], ([bottom, key]) => {
  opacity.value = key && bottom !== ROMAN ? 0 : 100;
});

// Where each end starts, whenever what's on offer changes. A step's own lists start on their first choice. Otherwise
// the right starts on the first comparison on offer (or Roman, with none), and the left on Roman under a comparison,
// the background under Roman. A comparison it starts on comes up faded out, so the view doesn't change until the
// slider moves; one already up (a step's setup put it there) stays.
const sliderLeftStart = computed<SliderLeftChoice>(() => sliderStep.value?.sliderLeft?.[0] ?? ALL_SKY);
watch(
  () => JSON.stringify([sliderLeftChoices.value, sliderRightChoices.value]),
  () => {
    const ownLists = objectCardComparisons.value ? undefined : sliderStep.value;
    const rightStart = ownLists?.sliderRight?.[0] ?? contextComparisons.value[0] ?? ROMAN;
    if (!shownComparison.value && rightStart !== ROMAN) {
      showComparison(rightStart);
    }
    const top = shownComparison.value ?? ROMAN;
    sliderBottom.value = ownLists?.sliderLeft?.[0] ?? (top === ROMAN ? ALL_SKY : ROMAN);
  },
);
// A comparison put up from elsewhere (a step's setup or Tell Me More) goes over Roman, and once it's gone with
// nothing else on offer, the left goes back to where it starts.
watch(shownComparison, (key, oldKey) => {
  if (key && !oldKey && !contextComparisons.value.includes(key)) {
    sliderBottom.value = ROMAN;
  } else if (!key && !contextComparisons.value.length) {
    sliderBottom.value = sliderLeftStart.value;
  }

  if (key != null) {
    const image = modeImages[mode.value];
    const comparisons = tourComparisonImages[image];
    if (comparisons != null) {
      comparisons.push(key);
    } else {
      tourComparisonImages[image] = [key];
    }
  }
});

// Hints a step brings up (the gesture hint, the slider's pickers opened for it) are shown until they've been seen
// once, and that's remembered in this browser under a key for each, so a step that calls for one later (or on another
// visit) leaves it out. Storage can be unavailable (private browsing, blocked site data), and then it's remembered for
// this visit only.
function seenBefore(key: string) {
  try {
    return window.localStorage.getItem(key) === "true";
  } catch {
    return false;
  }
}
function rememberSeen(key: string) {
  try {
    window.localStorage.setItem(key, "true");
  } catch {
    // not stored: remembered for this visit only, by the caller's own state
  }
}
// And the visitor's own on/off choices (the labels, the controls box), the same way: null for none made yet (or no
// storage)
function storedChoice(key: string): boolean | null {
  try {
    const value = window.localStorage.getItem(key);
    return value === null ? null : value === "true";
  } catch {
    return null;
  }
}
function storeChoice(key: string, on: boolean) {
  try {
    window.localStorage.setItem(key, String(on));
  } catch {
    // not stored: remembered for this visit only, by the caller's own state
  }
}

const showComparisonPicker = ref(false);
// A comparison picked from the picker comes up at full strength straight away (the slider at the top), and the camera
// flies to it. An object's card that's open is closed, unless the comparison is one of the object's own: another may be
// elsewhere in the image (as on the Galactic Center), and the card would stay up offering to recenter on an object
// that's no longer what's being looked at.
// Closing the card while exploring closes the tour too, whose cleanup (the showTour watcher) takes down the comparison
// and stops the camera, so the comparison and the flight wait a tick for it (as Tell Me More's picker did).
// Unticking Comparison Images takes down the comparison that's up, unless it's one of the open object card's own.
// (On the checkbox's own change, not a watcher: the tour turns the picker off as it starts, and its steps put up their
// own comparisons.)
function comparisonPickerChosen(on: boolean | null) {
  const key = shownComparison.value;
  if (!on && key && !selectedObjectComparisons.value.includes(key)) {
    showComparison(null);
  }
}
// Phones (isMobile, Vuetify's xs: under 600px wide) aren't offered Comparison Images or Coordinates; their checkboxes
// are left out of the controls. Shrinking the window to a phone's width with either on turns it off first, as unticking
// it would (so a comparison from the picker goes too), rather than leaving it on with no checkbox to turn it off. A
// watcher runs before the render that drops the checkboxes. Widening again leaves them off.
watch(isMobile, (phone: boolean) => {
  if (!phone) {
    return;
  }
  if (showComparisonPicker.value) {
    showComparisonPicker.value = false;
    comparisonPickerChosen(false);
  }
  showCoordinates.value = false;
});
// A card and its comparison come and go together: clearing with the X closes an open card (many cards are written
// about their comparison image, so one left without it wouldn't make sense), as does picking a comparison that isn't
// the card's own
function pickComparison(key: ComparisonKey | null) {
  if (selectedObject.value && (!key || !selectedObjectComparisons.value.includes(key))) {
    dismissSelectedObject();
  }
  if (key) {
    selectedObject.value = objectForComparison(key);
  }
  nextTick(() => {
    showComparison(key, true);
    if (key) {
      flyToComparison(key, 2);
    }
  });
}

// A step with openSliderPickers opens both pickers as it starts, to show what they do. They stay open (persistent)
// until each is used, SliderEndPicker's 8 seconds run out, or the step ends. Seen means one of them closed while the
// step is still up (picked from, timed out, or clicked shut); leaving the step while they're open doesn't count.
const PICKERS_SEEN_KEY = "roman-first-images:sliderPickersSeen";
// the key it had before (Dec 2026), for anyone who saw them then
const OLD_PICKERS_SEEN_KEY = "roman-first-look-slider-pickers-seen";
let pickersSeen = seenBefore(PICKERS_SEEN_KEY) || seenBefore(OLD_PICKERS_SEEN_KEY);

// Going into exploring (choosing "Let me explore" on the splash screen, or closing the tour), the controls box is as
// the visitor last left it while exploring, remembered in this browser; open the first time (nothing remembered yet),
// to show what can be turned on and off, the object labels among them. What the tour does with it (its steps, and
// closing it as the tour starts) isn't the visitor's choice, so isn't remembered
const CONTROLS_OPEN_KEY = "roman-first-images:controlsOpen";
let controlsOpenChoice = storedChoice(CONTROLS_OPEN_KEY);
function openControlsForExplore() {
  showOptions.value = controlsOpenChoice ?? true;
}
watch(showOptions, (open) => {
  if (showTour.value && !exploring.value) {
    return;
  }
  controlsOpenChoice = open;
  storeChoice(CONTROLS_OPEN_KEY, open);
});
const stepOpensPickers = computed(
  () => showTour.value && !onPage.value && !!currentTour.value?.stepContent.value.openSliderPickers,
);
const pickersOpenedByStep = ref(false);
const bottomPickerOpen = ref(false);
const topPickerOpen = ref(false);
watch(stepOpensPickers, (opens) => {
  pickersOpenedByStep.value = opens && !pickersSeen;
  bottomPickerOpen.value = pickersOpenedByStep.value;
  topPickerOpen.value = pickersOpenedByStep.value;
});
watch([bottomPickerOpen, topPickerOpen], ([bottom, top], [wasBottom, wasTop]) => {
  const closed = (wasBottom && !bottom) || (wasTop && !top);
  if (closed && pickersOpenedByStep.value && stepOpensPickers.value) {
    pickersSeen = true;
    rememberSeen(PICKERS_SEEN_KEY);
  }
  // once both are shut, opening one again by hand is an ordinary menu, which a click elsewhere closes
  if (!bottom && !top) {
    pickersOpenedByStep.value = false;
  }
});


const sliderListPreviewing = ref(false);
function previewSliderList(durationMs = 3000) {
  sliderListPreviewing.value = true;
  nextTick(() => {
    topPickerOpen.value = true;
  });
  setTimeout(() => {
    topPickerOpen.value = false;
    sliderListPreviewing.value = false;
  }, durationMs);
}

// each tour step opts in to the splash gesture with showGesture (see TourSetup)
const stepShowsGesture = computed(() => !!currentTour.value?.stepContent.value.showGesture);

// The gesture hint is seen (seenBefore) once it's closed with its X, clicked, or gone after its 8 seconds. Leaving the
// step while it's still up doesn't count: it's only hidden then, so it shows again
const GESTURE_SEEN_KEY = "roman-first-images:gestureSeen";
// the key it had before (Dec 2026), for anyone who saw it then
const OLD_GESTURE_SEEN_KEY = "roman-first-look-gesture-seen";
const gestureShown = ref(!(seenBefore(GESTURE_SEEN_KEY) || seenBefore(OLD_GESTURE_SEEN_KEY)));
watch(gestureShown, (shown) => {
  if (!shown) {
    rememberSeen(GESTURE_SEEN_KEY);
  }
});

// a step can set the controls box's checkboxes (labels, slider, the three telescope views) and open or close the box
// itself, as it starts (see TourSetup); a step that doesn't say leaves them as they are.
// Only while the tour is running: currentTour also changes when panning brings another image to the middle, and its
// step's settings then would change the controls under someone exploring (turning the labels off, say, until they
// tick them again). Not while an object's card is open with the tour otherwise closed (exploring) either: that
// opens the sheet, not the tour, and a step's labels off would close the card at once. Opening the tour applies them.
// A tour starts with resetForTour (in the showTour watcher, just before its step's setup), so nothing carries over from
// the last tour or from exploring; within a tour, a setting a step doesn't mention stays as the step before left it.
watch(
  () => {
    const tour = showTour.value && !exploring.value ? currentTour.value : undefined;
    return [tour, tour?.stepContent.value] as const;
  },
  ([tour, step], old) => {
    const [oldTour, oldStep] = old ?? [];
    // if tour or step are undefined, do nothing.
    // if same tour step, do nothing
    if (!tour || !step || (tour === oldTour && step === oldStep)) {
      return;
    }
    if (step.showLabels !== undefined) {
      showLabels.value = step.showLabels;
    }
    if (step.showSlider !== undefined) {
      showSlider.value = step.showSlider;
    }
    if (step.showOptions !== undefined) {
      showOptions.value = step.showOptions;
    }
    if (step.showRomanView !== undefined) {
      roman.show = step.showRomanView;
    }
    if (step.showWebbView !== undefined) {
      jwst.show = step.showWebbView;
    }
    if (step.showHubbleView !== undefined) {
      hubble.show = step.showHubbleView;
    }
  },
  { immediate: true },
);

// the tour content components emit a string; each action they can trigger is handled here
function handleTourAction(action: string) {
  if (action === "next") {
    currentTour.value?.next();
    return;
  }
  if (action === "close") {
    showTour.value = false;
    return;
  }
  if (action === "tell-me-more") {
    openInfoSheet("tell-me-more");
    return;
  }
  console.warn(`Unhandled tour action: ${action}`);
}

// The info sheet shows one page at a time, with no tab bar. Two buttons open it: the "i" on Roman's science (which
// links to the user guide, and the guide back to it), and the lightbulb on Tell Me More about the image in view. A
// button switches the sheet to its page, or closes the sheet if its page (or, for the "i", the guide) is already up.
// The tab "" is the first page, Roman's science (TabbedSheet's default).
const generalInfoOpen = computed(() => showTextSheet.value && infoSheetTab.value !== "tell-me-more");
// the buttons the current step disables (TourSetup.disabledButtons), only while the tour's running
const disabledButtons = computed<DockButton[]>(() =>
  showTour.value && !exploring.value ? (currentTour.value?.stepContent.value.disabledButtons ?? []) : [],
);
// the current image's tour isn't released yet (TourPart.unreleased): its Tour buttons are greyed out, "Coming soon!"
const tourComingSoon = computed(() => !!tourParts[orderedTourNames[mode.value]]?.unreleased);
function buttonDisabled(button: DockButton) {
  if (button === "tour" && tourComingSoon.value) {
    return true;
  }
  return disabledButtons.value.includes(button);
}

// on phones and tablets the "i" pages open as a full-screen overlay down to the bar, not in the drawer
const infoOverlay = computed(() => barLayout.value && generalInfoOpen.value);
// and the controls as an overlay above the bar too, out of the way of the "i" pages' overlay and the image picker.
// About Image (Tell Me More) is in the drawer, so they stay up over it, as they do over the tour
const controlsOverlay = computed(
  () => barLayout.value && showOptions.value && !generalInfoOpen.value && !showImagePicker.value,
);
// Where there's room, the controls overlay sits at the bottom left, just above the drawer, with the opacity slider's
// row moved over to its right (.beside-slider, #app.controls-beside-slider); narrower, it sits above the slider. The
// room: the box's 400px, the slider's 15rem minimum, and 1rem margins, ~690px
const CONTROLS_BESIDE_SLIDER_MIN_WIDTH = 720;
const controlsBesideSlider = computed(() => viewportWidth.value >= CONTROLS_BESIDE_SLIDER_MIN_WIDTH);
// the opacity slider over the sky is up: with it down, the narrow layout's overlay drops into its place (.no-slider).
// Always with a comparison up, wherever the camera is, as the way to take it down (Roman on the right)
const opacitySliderShown = computed(
  () =>
    (mainImageInView.value || !!shownComparison.value) &&
    (shownComparison.value || offeredComparisons.value.length ? !tellMeMoreOpen.value : showSlider.value),
);

// The bar layout's overlays (the image picker, the "i" pages and the controls): the bar's and the drawer's heights for
// their CSS (--bar-height, --drawer-bottom-height), and a tap on the scrim around the box (the dialog's content element
// itself, not anything in the box) closes them. The bar is outside the dialog, so its buttons' own toggles aren't
// affected.
function overlayContentProps(close: () => void) {
  return {
    style: { "--bar-height": `${barHeight.value}px`, "--drawer-bottom-height": `${drawerHeight.value}px` },
    onClick: (event: MouseEvent) => {
      if (event.target === event.currentTarget) {
        close();
      }
    },
  };
}
// Tell Me More has its own comparison slider, so the one over the sky steps aside
const tellMeMoreOpen = computed(() => showTextSheet.value && infoSheetTab.value === "tell-me-more");
// (sets the sheet directly: showTextSheet's setter toggles it, which would close a sheet already open on the other face)
function openInfoSheet(tab: "" | "tell-me-more") {
  infoSheetTab.value = tab;
  sheet.value = "text";
}
function toggleGeneralInfo() {
  if (generalInfoOpen.value) {
    sheet.value = null;
  } else {
    openInfoSheet("");
  }
}
function toggleTellMeMore() {
  if (tellMeMoreOpen.value) {
    sheet.value = null;
  } else {
    openInfoSheet("tell-me-more");
  }
}

// closed on Tell Me More, the sheet reopens (from anywhere that just opens it) on its general face
watch(showTextSheet, (open) => {
  if (!open && infoSheetTab.value === "tell-me-more") {
    infoSheetTab.value = "";
  }
});

// the comparisons the current tour's image offers in Tell Me More
// we need to make sure and react to if the comparison wtml has in fact loaded, otherwise get blanks
const tellMeMoreComparisons = computed<ComparisonOption[]>(() =>
  (comparisonsWtml.loaded.value ? currentImageInfo.value?.comparisons ?? [] : []).flatMap((key) => {
    const comparison = comparisons[key];
    if (!comparison) {
      return [];
    }
    return [{ key, name: comparison.name, shortName: comparison.shortName, place: comparisonPlace(key), description: comparisonDescription(key) }];
  }),
);

const showImagePicker = ref(false);

// set by switching images: the new image's tour starts from its intro whenever it next opens
let restartTour = false;
// set by the splash's "Let me explore", which opens the picker: an image picked from it is jumped to, not flown to.
// Cleared when the picker closes, however it closes (a pick, its X, the bar's buttons), so later picks fly as usual
let firstPickInstant = false;
// EXPERIMENT (see pickImage): most people's double-clicks have 100-250ms between the clicks
const PICKER_CLOSE_DELAY_MS = 250;
// the tile just picked, highlighted while the picker closes; cleared when it next opens, not as it closes, so the
// highlight lasts through the fade-out
const pickedImage = ref<number | null>(null);
watch(showImagePicker, (open) => {
  if (open) {
    pickedImage.value = null;
  } else {
    firstPickInstant = false;
  }
});
function pickImage(index: number) {
  // read before closing the picker below, which clears it
  const instant = firstPickInstant;
  pickedImage.value = index;
  // EXPERIMENT: the picker stays up a moment after a pick, so a double-click's second click lands on the same tile
  // (ImagePicker's dblclick -> jumpToImage); closed at once, the second click lands on the sky behind it.
  // Not on touchscreens: a double-tap doesn't give a dblclick there, so the wait would buy nothing
  if (window.matchMedia("(pointer: coarse)").matches) {
    showImagePicker.value = false;
  } else {
    setTimeout(() => {
      showImagePicker.value = false;
    }, PICKER_CLOSE_DELAY_MS);
  }
  selectedObject.value = null;
  showComparison(null);
  // picking an image doesn't start its tour; the tour button does, so that's the visitor's choice (and not every
  // image may have a tour). Any open tour closes, and the camera flies to the image as clicking its label does
  showTour.value = false;
  // and what the last tour's steps put up (the slider, the fields of view) goes too; but not the controls box, which
  // is the visitor's to open and close while exploring, so it stays as it was
  const controlsOpen = showOptions.value;
  resetForTour();
  showOptions.value = controlsOpen;
  updateImagePickerTracking(index);
  mode.value = index;
  // its tour starts from the intro when the tour button next opens it
  restartTour = true;
  // the flight waits for the close above to run: it stops the camera (cancelMove), which would stop this too
  nextTick(() => {
    const place = topLevelPlaces[index];
    if (place) {
      handleSelection(place, "click", instant);
    }
  });
}

// a double-click in the picker: its clicks have already picked the image (pickImage) and started the flight, so
// stop that and go there at once, as double-clicking a label on the sky does
function jumpToImage(index: number) {
  cancelMove();
  gotoMainImage(index, true);
}

const pointerDown = ref(false);
function cancelMove() {
  // eslint-disable-next-line @typescript-eslint/ban-ts-comment
  // @ts-ignore
  if (WWTControl.singleton.get__mover() != null) WWTControl.singleton.set__mover(null);

  // eslint-disable-next-line @typescript-eslint/ban-ts-comment
  // @ts-ignore
  store.$wwt.inst.arrivePromises.forEach((p: Promise<void>) => p.reject("cancelled"));
}
</script>

<style lang="less">
@import url("https://fonts.googleapis.com/css2?family=Source+Sans+3:ital,wght@0,200..900;1,200..900&display=swap");

:root {
  --default-font-size: clamp(0.9rem, min(1.7vh, 1.7vw), 1.1rem);
  --default-line-height: clamp(1rem, min(2.2vh, 2.2vw), 1.6rem);
}

html {
  height: 100%;
  margin: 0;
  padding: 0;
  overflow: hidden;

  -ms-overflow-style: none;
  scrollbar-width: none;

  &::-webkit-scrollbar {
    display: none;
  }

  scrollbar-color: rgb(var(--v-theme-color-tone-1)) transparent;
}

body {
  position: fixed;
  width: 100%;
  height: 100%;
  margin: 0;
  padding: 0;
  overflow: hidden;

  font-family: "Source Sans 3", Helvetica, sans-serif;
  font-weight: regular;
  color: rgb(var(--v-theme-on-background));

  &.kiosk {
    a {
      pointer-events: none !important;
      text-decoration: none !important;
    }
  }
}

#main-content {
  position: relative;
  height: 100%;
  width: 100%;
  overflow: hidden;
  container-type: size;
}

#app {
  width: 100%;
  height: 100%;
  margin: 0;
  overflow: hidden;
  font-size: var(--default-font-size);

  .wwtelescope-component {
    position: absolute;
    top: 0;
    width: 100%;
    height: 100%;
    border-style: none;
    border-width: 0;
    margin: 0;
    padding: 0;
  }
}

.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.3s;
}

.fade-enter,
.fade-leave-to {
  opacity: 0;
}

// Vuetify animates v-main's padding (where it makes room for the drawer) over 0.2s. That matches the drawer sliding in
// and out, but turning a tablet moves the drawer from the bottom to the side (or back) at once, and the content then
// slid after it on its own, the image's name at the top lurching across. Off: the tradeoff is that the content now
// moves straight to its place as the drawer opens or closes, rather than with it
main.v-main {
  transition: none;
}

// Three columns: the buttons on the left, the image's name (and the slider, when it's up there) in the middle half, and
// the right-hand buttons. The side columns are always the same width, so the middle stays centred on the screen
// whichever of them has anything in it (the left one isn't there at all in the bar layout)
#top-content {
  position: absolute;
  top: 1rem;
  left: 1rem;
  width: calc(100% - 2rem);
  pointer-events: none;
  display: grid;
  grid-template-columns: minmax(0, 1fr) 50% minmax(0, 1fr);
  align-items: start;
}

#left-buttons {
  grid-column: 1;
  // only as wide as the buttons, not the whole column: #options-content opens beside it
  justify-self: start;
  display: flex;
  flex-direction: column;
  gap: 10px;
  // so #options-content can open by the column
  position: relative;
}

.svg-inline--fa {
  aspect-ratio: 1.3 / 1;
}

// the two button columns at least a button wide, so the image's name between them stays centred: on phones and tablets
// the left one is empty (its buttons are in the bar) while the right one has the share button
#left-buttons,
#right-buttons {
  min-width: 40px;
}

#right-buttons {
  grid-column: 3;
  justify-self: end;
  display: flex;
  flex-direction: column;
  gap: 10px;
  align-items: flex-end;
  height: auto;
}

#top-content .icon-wrapper,
#drawer-bar .icon-wrapper {
  // hack so that non-square icons don't look like ovals
  border-radius: 99999px !important;
  aspect-ratio: 1/1;
  // even padding
  padding: 8px !important;
  border-width: 2px !important;

  // !important beats the icons' inline sizes
  >.v-icon {
    font-size: 20px !important;
    width: 20px !important;
    height: 20px !important;
  }

  @media (width <=600px) {
    padding: 6px !important;

    >.v-icon {
      font-size: 18px !important;
      width: 18px !important;
      height: 18px !important;
    }
  }
}

// on phones the bar's buttons are about 20% smaller than the top ones there: 28px across rather than 34
@media (width <=600px) {
  #drawer-bar .icon-wrapper {
    padding: 5px !important;

    >.v-icon {
      font-size: 14px !important;
      width: 14px !important;
      height: 14px !important;
    }
  }
}

// pressed state, as in voyager-light-day: filled with the button color, icon in the dark navy
#top-content .icon-wrapper.sheet-toggle.active,
#drawer-bar .icon-wrapper.sheet-toggle.active {
  background-color: rgb(var(--v-theme-secondary));
  border-color: rgb(var(--v-theme-secondary));
  color: rgb(var(--v-theme-roman-dark-navy));
}

#bottom-content {
  display: flex;
  flex-direction: column;
  position: absolute;
  bottom: 8px;
  right: 0;
  width: 100%;
  align-items: flex-end;
  pointer-events: none;
  align-items: flex-end;
  gap: 10px;

  >* {
    pointer-events: auto;
  }
}


#body-logos {
  align-self: flex-end;

  img {
    margin-inline: 0.5rem;
  }
}

#body-logos a {
  margin-inline: 0.5rem;
}

// From Sara Soueidan (https://www.sarasoueidan.com/blog/focus-indicators/) & Erik Kroes (https://www.erikkroes.nl/blog/the-universal-focus-state/)
:focus-visible,
button:focus-visible,
.focus-visible,
.wwt-tracked-content:focus-visible .tracked-places,
.v-selection-control--focus-visible .v-selection-control__input {
  outline: 9px double white !important;
  box-shadow: 0 0 0 6px black !important;
  border-radius: 0.125rem;
}

// Vuetify's fields (the comparison picker's v-select) take focus on a text input inside them, and browsers always count
// a focused text input as :focus-visible, even after a click or tap; the rule above then drew the ring round that
// inner input, a blank box inside the field. So no ring on the input itself, and the ring round the whole field only
// when focus came from the keyboard (data-focus-source, set by the Tab and pointer listeners in main.ts).
// (src/css/focus-visible.less, from Voyager, does the same, but isn't imported here, and the !important above would
// beat it anyway.)
.v-field input:focus-visible {
  outline: none !important;
  box-shadow: none !important;
}

html[data-focus-source="keyboard"] .v-field:has(input:focus-visible) {
  outline: 9px double white;
  box-shadow: 0 0 0 6px black;
  border-radius: 0.125rem;
}

.wwt-tracked-content:focus-visible {
  outline: none !important;
  box-shadow: none !important;
}

.drawer-side .info-sheet .cds-info-sheet-tab h3 {
  font-size: 10pt;
}

// the old tabs used the browser's default h3 size when the sheet is at the bottom
.drawer-bottom .info-sheet .cds-info-sheet-tab h3 {
  font-size: 1.17em;
}

.info-sheet {
  .cds-info-sheet-tabs {
    --v-tabs-height: 32px;
  }

  .cds-info-sheet-tab.v-btn.v-tab.v-tab.v-tab--selected {
    background-color: transparent;
  }

  div.background-header-image {
    width: 100%;
    height: 100px;
    background-image: url("@/assets/Roman_Still_2.jpg");
    background-size: cover;
    background-position: center;
    position: relative;
  }

  div.background-roman-image {
    width: 80%;
    aspect-ratio: 1 / 1;
    background-image: url("@/assets/Nancy_Grace_Roman_orig.jpg");
    background-size: cover;
    background-position: center;
    position: relative;
  }

  // image credits: gray, so only their links show in the links' blue. A mid gray (6.2:1 on the sheet's navy) rather
  // than the theme's grays: color-tone-gray-1 is barely apart from the text's off-white, and gray-2 only 2.7:1
  cite {
    color: #a8adb0;
    font-size: 0.9em;
  }

  // each image's credit sits just under it
  .tab-page p.image-credit {
    margin: 0.25em 0 1em;
  }

  // The sheet's type (Roman's science, the user guide, Tell Me More): headings in Roman's cyan, reading text in
  // off-white, links in the secondary blue. The cyan is too close to white for color alone to tell heading levels
  // apart, so they differ by size, weight and case: h1 the page title, h2 its sections (underlined), h3 bold capitals
  // at the text's own size
  .tab-page {
    color: rgb(var(--v-theme-color-off-white));

    h1,
    h2,
    h3 {
      color: rgb(var(--v-theme-primary));
      font-weight: bold;
      line-height: 1.2;
    }

    h1 {
      margin: 0.25rem 0 0.5rem;
      font-size: 1.5em;
    }

    h2 {
      margin: 1.25em 0 0.5em;
      padding-bottom: 0.2em;
      border-bottom: 1px solid rgba(var(--v-theme-primary), 0.35);
      font-size: 1.2em;
    }

    h3 {
      margin: 1em 0 0.25em;
      font-size: 1.125em;
      text-transform: uppercase;
      letter-spacing: 0.06em;
    }

    // the user guide's credits: their h3s are organization names, kept as they're written
    .credits h3 {
      text-transform: none;
      letter-spacing: normal;
    }

    p {
      margin-block: 0.5em;
    }

    // Vuetify's reset leaves lists no left padding, so their bullets (drawn outside the text) hung into the margin.
    // This is the bullet and its gap (20px measured, at 14.55px text), so the bullets line up with the paragraphs
    ul {
      padding-inline-start: 1.375em;
    }

    a {
      color: rgb(var(--v-theme-secondary));
    }

    li {
      margin-block: 0.5em;
    }
  }

  // icons of the app's buttons, in the guide's text and as its button list's bullets: the buttons' own blue (their
  // accentColor2). Specific enough to beat TabbedSheet's .bullet-icon color
  &.cds-info-sheet .tab-page .button-icon.button-icon {
    color: rgb(var(--v-theme-secondary));
  }

  // a list whose items each start with an icon (.bullet-icon): the icons are its bullets, at the paragraphs' edge, and
  // each item's text hangs past its icon, wrapped lines included. 2.125em is the icon's box in the item's em: its 1.2em
  // width and 0.5em padding (TabbedSheet's .bullet-icon) at fa-lg's 1.25em size
  .tab-page ul.icon-list {
    list-style: none;
    padding-inline-start: 0;

    li {
      padding-inline-start: 2.125em;
      text-indent: -2.125em;
    }
  }

  .tab-page .bullet-icon {
    color: var(--accent-color-2);
    width: 1.6em;
    padding-right: 0.5em;
  }

  .close-icon {
    position: absolute;
    top: 10px;
    right: 10px;
    z-index: 15;

    &:hover {
      cursor: pointer;
    }

    &:focus {
      color: white;
      border: 2px solid white;
    }
  }

  .scrollable {
    overflow-y: auto;
  }

  &.cds-info-sheet {
    // padding-bottom: 2px !important;

    .tab-page {
      font-size: ~"max(14px, calc(0.7em + 0.3vw))";
      letter-spacing: 0.0178571429em; // from vuetify's .v-card-text
      padding: 1em;

      a {
        text-decoration-style: solid;
      }

      .end-spacer {
        height: 25px;
      }
    }
  }

  // This prevents the tabs from having some extra space to the left when the screen is small
  // (around 400px or less)
  .v-tabs:not(.v-tabs--vertical).v-tabs--right>.v-slide-group--is-overflowing.v-tabs-bar--is-mobile:not(.v-slide-group--has-affixes) .v-slide-group__next,
  .v-tabs:not(.v-tabs--vertical):not(.v-tabs--right)>.v-slide-group--is-overflowing.v-tabs-bar--is-mobile:not(.v-slide-group--has-affixes) .v-slide-group__prev {
    display: none;
  }
}

.place-info {
  position: absolute;
  padding: 10px;
  top: 10px;
  right: 10px;
  max-width: 30%;
  display: flex;
  flex-direction: column;
  align-items: flex-end;
}

.place-info.place-info-tall {
  max-width: 60%;
  top: 20px;
}

// make sure we get the scrollbar for the folder view
.fv-root {
  // account for button and padding
  max-height: calc(100cqh - 2rem - 2rem);
}

.tracked-element {
  pointer-events: auto;
  transition: scale 0.2s ease-in-out;
}

.tracked-element:not(:has(.is-active)):hover {
  scale: 1.2;
  z-index: 10;
}

.tracked-places {
  font-size: 0.8em;
  padding: 0.25em 0.5em;
  background: rgba(var(--v-theme-roman-dark-navy), 0.8);
  color: rgb(var(--v-theme-on-surface));
  border: 1px solid rgb(var(--v-theme-secondary));
  backdrop-filter: blur(5px);
  border-radius: 9999px;
  // transform: translate(-50%, -50%); // center on the point
  transform: translateY(-50%) translateX(1.5em);
  white-space: nowrap;
}

.tracked-places:hover {
  border-color: rgb(var(--v-theme-secondary));
}

.tracked-places.is-active {
  border: 2px solid rgb(var(--v-theme-highlight));
  font-weight: 600;
}

/* dim the others while a card is open — add .has-selection to the markers' container */
.has-selection .tracked-places:not(.is-active) {
  opacity: 0.7;
}

.tracked-places:focus-visible {
  outline: 2px solid rgb(var(--v-theme-on-surface));
  outline-offset: 3px;
}

// the images' own labels (zoomed out) look like #current-image-label, which shows the same name and which they
// replace while they're up; points of interest keep the pill
.tracked-places.top-level-place {
  font-size: 1em;
  font-weight: bold;
  padding: 0.5em 1em;
  color: rgb(var(--v-theme-roman-light-cyan));
  background: rgba(var(--v-theme-roman-dark-navy), 0.9);
  border: 2px solid rgb(var(--v-theme-roman-light-cyan));
  border-radius: 5px;
  transform: translate(-50%, -100%);
}

.tracked-places.star {
  transform: translateY(-50%) translateX(0.5em);
}

// .tracked-places:not(.star):before {
//   position: absolute;
//   content:'';
//   box-shadow: 0px 0px 0px 2px black, 0px 0px 0px 4px white;
//   width: 0.5em;
//   height: 0px;
//   border-radius: 50%;
//   top: 50%;
//   left: -1em;
//   transform: translateY(-50%) translateX(-50%);
// }

// the panel the control button opens, styled like voyager-light-day's #frame-controls
#options-content {
  position: absolute;
  // under the whole button column, its left edge in line with the buttons
  top: calc(100% + 10px);
  left: 0;
  // the column is only a button wide, so size to the checkboxes instead
  width: max-content;
  // It opens 266px down: #top-content's 16px, the five 40px buttons and their four 10px gaps (240px), and this 10px.
  // Leaving 16px at the bottom, a short screen scrolls it rather than running it off the bottom (a landscape phone,
  // 390px tall, gets a ~108px window onto it)
  max-height: calc(100dvh - 282px);
  overflow-y: auto;
  padding: 8px;
  pointer-events: auto;
  // the floating tour card's background (TourSheet's background-color in the template), so the two match
  background-color: rgba(var(--v-theme-surface), 0.8);
  border: 1px solid rgb(var(--v-theme-secondary));
  border-radius: 5px;
  font-size: var(--default-font-size);

  .v-input,
  .v-label {
    font-size: inherit;
  }

  .v-selection-control {
    min-height: calc(2 * var(--default-font-size));
  }

  input[type="checkbox"] {
    color: rgb(var(--v-theme-color-tone-1));
  }

  .options-heading {
    padding: 2px 4px;
    font-size: 0.75em;
    letter-spacing: 0.1em;
    text-transform: uppercase;
    color: rgb(var(--v-theme-roman-secondary-blue));
  }

  // indented by one checkbox (28px at compact density), so these line up with Roman View's label; Region Circle
  // likewise under Points of Interest
  .options-compare,
  .options-circle {
    padding-left: 28px;
  }

  .options-caption {
    font-size: 0.85em;
    opacity: 0.7;
  }

  .options-divider {
    margin: 6px 4px;
  }
}

.fv-header {
  font-size: 11pt;
  font-weight: bold;
  min-width: 96px;

  svg {
    padding: 0px 5px;
    cursor: pointer;
    float: right;
  }
}

.infobox {
  position: fixed;
  left: 5px;
  // above the slider's row along the bottom: #bottom-content's 8px, the slider's ~40px, then a gap
  bottom: 56px;
  max-width: 50%;
  max-height: 50dvh;
  overflow-y: scroll;
  scrollbar-color: rgb(var(--v-theme-color-tone-1)) transparent;
}

.infobox.small-size {
  overflow-y: visible;
}

#app details.expansion-panel[open]>summary>strong {
  font-size: 1.2em;
}

@media (max-width: 644px) {
  .infobox.small-size.with-scalebar {
    bottom: 70px;
    left: 25%;
    transform: translateX(-50%);
  }
}

// the opacity slider, the credit and the logos share the last row of #bottom-content; it wraps if they don't fit side by side
#credit-row {
  // full width, so the slider gets all the room to the left of the logos
  align-self: stretch;
  display: flex;
  flex-wrap: wrap;
  justify-content: flex-end;
  align-items: center;
  gap: 0.5rem;
  // keeps the slider off the screen edges; #body-logos cancels the right side to stay where it was
  padding-inline: 1rem;
  // the row spans the bottom of the sky now, so only what's in it should catch the pointer
  pointer-events: none;

  >* {
    pointer-events: auto;
  }

  #body-logos {
    margin-right: -1rem;
  }
}

.coordinates {
  font-size: 10pt;
  position: absolute;
  right: 5px;
  bottom: 5px;
}

#app.bottom-drawer-open .coordinates {
  bottom: 47px;
}

// clear the floating tour at the bottom left: its 1rem inset plus 0.25rem margin, its width, then a 1rem gap
#main-content:has(#tour-location.tour-floating) #credit-row {
  padding-left: calc(2.25rem + min(var(--tour-width), var(--tour-max-width)));
}

.perma-credit {
  padding: 5px;
  background-color: rgba(0, 0, 0, 0.7);
  color: white;
  text-align: center;
  font-size: 0.9em;

  // without the logos (small screens) the credit is last in the row; keep it off the screen edge
  &:last-child {
    margin-right: 1rem;
  }
}

#center-buttons {
  grid-column: 2;
  min-width: 2rem;
  display: flex;
  flex-direction: row;
  align-items: center;
  justify-content: center;
  gap: 10px;
}

#current-image-label {
  padding: 4px 12px;
  background-color: rgba(var(--v-theme-surface), 0.8);
  color: rgb(var(--v-theme-roman-light-cyan));
  // the same border as the images' labels on the sky (.top-level-place), which show the same name
  border: 2px solid rgb(var(--v-theme-roman-light-cyan));
  border-radius: 5px;
  font-family: inherit;
  font-size: min(18px, 4.5vw);
  font-weight: bold;
  text-align: center;
  // it's a button now, inside #top-content's pointer-events: none
  pointer-events: auto;
  cursor: pointer;
}

.goto-preview {
  width: 4em;
  height: 2em;
  border-radius: 4px;
  margin-right: 0.5em;
}

#app details.expansion-panel {
  border-radius: 0.5em;
}

#app .fv-root.folder-view {
  border-radius: 0.5em;
  padding: calc(0.75em / 2);

  .item-name {
    font-size: 0.9em;
    line-height: 1.1;
  }
}

.infobox-content {
  p {
    margin-bottom: 1em;
  }
}

a {
  color: rgb(var(--v-theme-color-tone-1));
  text-decoration: underline;
  font-weight: regular;
}

a:visited {
  color: rgb(var(--v-theme-color-tone-1));
}

h4 {
  color: rgb(var(--v-theme-primary));
  font-weight: bold;
}

.scalebar {
  display: inline-block;
  width: fit-content;
  border-radius: 5px;
}

// #credit-row in the selector outranks CrossfadeSlider's scoped "background: none"
#credit-row .opacity-slider {
  background-color: rgba(33, 33, 33, 0.6);
  padding-inline: 0.5em;
  padding-block: 0.25em;
  border-radius: 5px;
  // fills the room left of the logos up to 600px, centred in it; below 15rem it wraps onto its own row above them
  flex: 1 1 0;
  min-width: 15rem;
  max-width: 600px;
  margin-inline: auto;

  // CrossfadeSlider caps its row at 450px (right for Tell Me More); here the gray box sets the width
  .opacity-slider-row {
    max-width: none;
  }
}

// on narrow screens half the bar leaves wide empty gaps beside the slider, so the middle takes all the room between the
// side columns, which shrink to what's in them
@media (width <= 600px) {
  #top-content {
    grid-template-columns: auto minmax(0, 1fr) auto;
  }

  #center-buttons {
    margin-inline: 1.5rem;
  }
}

.v-slider {
  width: 100% !important;
  pointer-events: auto;
}

#coming-soon {
  position: absolute;
  top: 50%;
  left: 50%;
  width: min(75vw, 75vh);
  aspect-ratio: 1 / 1;
  transform: translate(-50%, -50%);
  background-color: rgb(var(--v-theme-color-tone-3));

  font-size: min(3vw, 3vh);
  padding: 1em;

  border: 1em solid rgb(var(--v-theme-color-tone-2));
  border-radius: 1em;
  color: rgb(var(--v-theme-color-tone-gray-4));

  .coming-soon-text {
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    text-align: center;
  }

  h1 {
    margin-top: 0.5em;
    font-size: 3em;
    line-height: 1.2;
  }

  p {
    margin-block: 0.75em;
  }

  #close-coming-soon {
    float: right;
    font-size: 1.5em;
    color: rgb(var(--v-theme-secondary));
  }
}

.rating-root {
  position: absolute !important;
  right: 5px;
  bottom: 0;
  padding: 5px;
  width: fit-content !important;
  // left: 50%;
  // transform: translateX(-50%);
  gap: 0 !important;
  border: solid 1px #efefef !important;
  border-radius: 10px !important;
  background-color: #222222 !important;
  opacity: 0.95 !important;
  z-index: 20000;

  .rating-title {
    color: #efefef;
    font-size: var(--default-font-size);
  }

  .rating-icon-row {
    padding: 0px;

    .svg-inline--fa {
      height: 30px;
    }
  }

  .comments-box {
    width: 100%;
    margin-top: 20px;
  }

  .v-card-text {
    padding-bottom: 0;
  }

  .v-card-actions {
    padding: 0;
  }

  #user-experience-footer {
    margin: auto;
    display: flex;
    flex-direction: row;
    gap: 5px;
  }
}

/* floats the tour at the bottom left, its bottom edge level with the image credit's box in the lower right */
#tour-location.tour-floating {
  position: absolute;
  ;
  left: 1rem;
  // Level with the opacity slider's bottom, which is 8px up: #bottom-content's 8px (the slider is the tallest thing
  // in #credit-row, so centring doesn't raise it). Less the sheet's own 0.25rem (4px) margin. Static, so it needs
  // updating if those change.
  bottom: 4px;
  display: flex;
  flex-direction: column;
  z-index: 1000;

  .tour-text {
    flex: 0 1 auto;
    width: var(--tour-width);
    max-width: min(var(--tour-max-width), calc(100vw - 2rem));
    min-height: 0;
    max-height: 50vh;
  }

  // the floating box's own top padding (TourSheet's .info-box sets the default)
  .tour-sheet {
    --pad-top: 0.75rem;
  }

  // more room above Back/Next than the docked sheet gets: TourSheet's 0.5rem plus another 0.5rem
  .tour-sheet .tour-text-controls {
    margin-top: 1rem;
  }
}

#drawer .v-navigation-drawer__content {
  display: flex;
  flex-direction: column;
}

#tour-dock {
  display: contents;
}

// The bar layout (barLayout): the drawer is the swipe strip, the panels, and the bar of buttons, top to bottom. The
// strip carries the drawer's light-cyan top edge (red with an object's card up, as the card's edge is elsewhere), in
// place of the card's and the controls' own, so the edge stays put as the panels change and as the drawer collapses.
#drawer.drawer-bar {
  border-width: 0;
}

// the info sheet's one line linking Roman's science and the user guide (in place of a tab bar)
.info-sheet-page-link {
  display: block;
  margin: 0.25rem 0 0.5rem;
  padding: 0.25rem 0;
  color: rgb(var(--v-theme-secondary));
  font-size: var(--default-font-size);
  font-weight: bold;
  text-align: left;

  &:hover {
    text-decoration: underline;
  }
}

#drawer-panels {
  display: flex;
  flex-direction: column;
  flex: 1 1 0;
  min-height: 0;
}

// 14px under its 2px edge with a panel open, 24px (1.5rem) with the drawer shut: DRAWER_TOP. The bar is centred in it
#drawer-grab {
  display: block;
  flex: none;
  position: relative;
  height: calc(2px + 14px);
  padding: 0;
  background: none;
  border: none;
  border-top: 2px solid rgb(var(--v-theme-primary));
  cursor: pointer;
  // v-touch listens passively, so without this the browser also gets the swipe (pull-to-refresh on Android)
  touch-action: none;

  // the same bar as the tour sheet's own strip (TourSheet's .tour-sheet-grab)
  &::before {
    content: "";
    position: absolute;
    top: calc(7px - 1.5px);
    left: 42.5%;
    width: 15%;
    height: 3px;
    border-radius: 100px;
    background: rgb(var(--v-theme-secondary));
  }

  &.object-out-of-view {
    background: #616161;
  }
}

#drawer.drawer-shut #drawer-grab {
  height: calc(2px + 24px);

  &::before {
    top: calc(0.5rem - 1.5px);
  }
}

#drawer.drawer-object #drawer-grab {
  border-top-color: rgb(var(--v-theme-highlight));
}

// barHeight tall
#drawer-bar {
  flex: none;
  margin-block-start: auto;
  height: var(--bar-height);
  display: flex;
  justify-content: space-around;
  align-items: center;
  background: rgb(var(--v-theme-background-darker-navy));
}

// each button with its name under it (.bar-label). Equal shares of the bar, so the buttons are evenly
// spread however long their names
#drawer-bar .bar-item {
  flex: 1 1 0;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 4px;
}

#drawer-bar .bar-label {
  font-size: 14px;
  line-height: 1;
  white-space: nowrap;
  // capitals, spaced as the info sheet's h3s are
  text-transform: uppercase;
  letter-spacing: 0.06em;
  color: rgb(var(--v-theme-secondary));

  @media (width <=600px) {
    font-size: 11px;
  }
}

// greyed with its button while that's disabled, in the gray IconButton gives it (its disabledColor)
#drawer-bar .bar-item:has(> .icon-wrapper.disabled) .bar-label {
  color: rgba(255, 255, 255, 0.38);
}

// the card and the controls go without their own top edge and the space it took (the strip has the edge). The extra
// .drawer-bottom outranks the docked card's edge rules further down (#drawer.drawer-bottom ... .info-box)
#drawer.drawer-bottom.drawer-bar #tour-location.tour-docked .tour-sheet.info-box {
  border-top: none;
  --pad-top: 0px;
}

// The card's X (TourSheet's, a tour step's or an object's) is up in the swipe strip (see below), so the card lets it
// show past its top edge. TourSheet's float for it (its ::before, which in this flex-column text area would be a 28px
// item above the text, pushing it off centre) goes; a title keeps clear of the X's lower part anyway.
#drawer.drawer-bar #tour-location.tour-docked .tour-sheet:has(> .tour-sheet-close) {
  overflow: visible;

  .selected-info-scroll::before {
    content: none;
  }

  .selected-object-card h3,
  .tour-step-card h3 {
    padding-right: 1.75rem;
  }
}

// The edge the user sees above the card is the drawer's light-cyan line, at the top of the swipe strip, so the X is 6px
// below that, as other X's are below their box's edge: up in the strip's right end (clear of its centred grab bar),
// 10px above the card's own top (the line's 2px and the open strip's 14px, less 6px). The card lets it show there
// (overflow, above); it's later in the page than the strip, so it's on top and takes its own taps.
// Tell Me More's X does the same (#drawer.drawer-bar .info-sheet, below).
#drawer.drawer-bottom.drawer-bar #tour-location.tour-docked .tour-sheet.info-box>.tour-sheet-close {
  top: -10px;
}

// The scrim around the overlays in the bar layout (the image picker and the "i" pages): the image picker's own dimmed,
// blurred look. Defined here only; on :root because Vuetify puts dialogs outside #app.
:root {
  --overlay-scrim: rgba(0, 0, 0, 0.6);
  --overlay-scrim-blur: 5px;
}

// The overlays in the bar layout cover the screen down to the bar (barHeight), so the bar stays in view and usable,
// with the scrim; the overlay itself is a box 90% of that each way, in the middle.
// (--bar-height and --drawer-bottom-height are passed on their content-props: Vuetify puts dialogs outside #app,
// where cssVars don't reach.) Below the bar there may also be the data collection footer, while it's up. Its height
// isn't fixed (its text wraps), but Vuetify's own --v-layout-bottom counts it, with the drawer: the drawer's top from
// the bottom of the screen. Less the drawer's height, that's the footer's. Vuetify sets it on v-main, so the dialogs
// are attached there rather than at the end of the page
.v-dialog.v-dialog--fullscreen > .v-overlay__content.above-bar {
  --footer-height: calc(var(--v-layout-bottom) - var(--drawer-bottom-height));
  height: calc(100% - var(--footer-height) - var(--bar-height));
  max-height: calc(100% - var(--footer-height) - var(--bar-height));
  display: flex;
  align-items: center;
  justify-content: center;
  background-color: var(--overlay-scrim);
  backdrop-filter: blur(var(--overlay-scrim-blur));

  >.overlay-box {
    width: 90%;
    height: 90%;
    display: flex;
    flex-direction: column;
    overflow: hidden;
    border-radius: 8px;
  }

  // the "i" pages' sheet fills its box, and scrolls inside it
  .overlay-box>.info-overlay {
    flex: 1 1 auto;
    min-height: 0;
  }

  // ImagePicker sizes its grid to the viewport (100svh less its 3rem heading); in the box it takes what's left of the
  // box instead. (The extra classes outrank its scoped rule.)
  .overlay-box .image-picker {
    flex: 1 1 auto;
    min-height: 0;
    height: auto;
    overflow-y: auto;
  }
}

// the docked tour takes what's left of the drawer rather than all of it
#drawer #tour-location.tour-docked {
  flex: 1 1 0;
  min-height: 0;
}

#options-content .options-close {
  position: absolute;
  top: 4px;
  right: 4px;
  // over the first checkbox's row, whose click area runs the panel's width and comes later in the page
  z-index: 1;
  color: rgb(var(--v-theme-secondary));
}

// The controls as a plain grid of checkboxes, two columns, without the headings, to keep them short: the phone and
// tablet overlay (.controls-overlay).
//
//   Roman View          Points of Interest
//     Webb  Hubble      Region Circle
//   Opacity Slider      Adjust Image (Reset)
// with Adjust Image's sliders across the bottom. The groups are flattened (display: contents) so their checkboxes
// are grid items; the headings and the Compare caption are only hidden visually, so screen readers still announce
// each group by them.
// Its X goes across the top-right corner (so whatever holds the panel leaves ~9px around it for that).
.options-two-column() {
  // for the X across its corner (below)
  overflow: visible;

  // Its X across the top-right corner, half outside, as the tour card's sits across its top edge, so it takes no room
  // from the two columns; on a disc of the panel's colour, so it reads over the border and the sky
  .options-close {
    top: 0;
    right: 0;
    transform: translate(40%, -40%);
    background-color: rgb(var(--v-theme-surface));
    border: 1px solid rgb(var(--v-theme-secondary));
    border-radius: 50%;
  }

  display: grid;
  // columns sized to their content, so the wider one (Webb and Hubble side by side) gets the room it needs
  grid-template-columns: auto auto;
  justify-content: space-between;
  column-gap: 8px;
  align-content: start;

  >[role="group"],
  >.options-adjust {
    display: contents;
  }

  .options-heading,
  .options-caption {
    position: absolute;
    width: 1px;
    height: 1px;
    padding: 0;
    overflow: hidden;
    clip-path: inset(50%);
    white-space: nowrap;
  }

  >.options-divider {
    display: none;
  }

  // grid-row and grid-column rather than grid-area: Less reads "1 / 2" as a division
  .options-roman {
    grid-row: 1;
    grid-column: 1;
  }

  .options-poi {
    grid-row: 1;
    grid-column: 2;
  }

  .options-circle {
    grid-row: 2;
    grid-column: 2;
    padding-left: 20px;
  }

  .options-opacity {
    grid-row: 3;
    grid-column: 1;
  }

  .options-adjust-row {
    grid-row: 3;
    grid-column: 2;
  }

  // no width of its own (width 0, then stretched to its area), so it doesn't widen the columns it spans, which would
  // move the right-hand column over as it opens
  .options-adjust-sliders {
    grid-row: 4;
    grid-column-start: 1;
    grid-column-end: 3;
    width: 0;
    min-width: 100%;
  }

  // Webb and Hubble side by side in row 2, indented under Roman View (their caption is hidden, above). The widest
  // row, so the indent is kept small enough for the two columns to fit a 360px phone
  .options-compare {
    grid-row: 2;
    grid-column: 1;
    display: flex;
    column-gap: 4px;
    padding-left: 14px;

    .v-input {
      flex: none;
    }
  }

  // labels on one line, so each column is as wide as its longest label rather than squeezed
  .v-label {
    white-space: nowrap;
  }
}

// Phones and tablets: the controls as an overlay over the sky (controlsOverlay), just above the drawer (open or
// collapsed: --drawer-bottom-height, less the bar's own height, since the overlay already stops at the bar), leaving
// room between them for the opacity slider's row, which reaches up to 50px above the drawer: 58px leaves 8px over it.
// Centred, and capped at about a large phone's width. No scrim, and only the panel takes clicks, so the sky around it
// can still be dragged and zoomed (to see the image change as the sliders move); the bar's Controls button closes it.
.v-dialog.v-dialog--fullscreen>.v-overlay__content.above-bar.controls-overlay {
  // (Vuetify's dialog content is a column: justify-content places it top to bottom, align-items side to side)
  justify-content: flex-end;
  align-items: center;
  padding: 1rem 1rem calc(var(--drawer-bottom-height) - var(--bar-height) + 58px);
  background-color: transparent;
  backdrop-filter: none;
  pointer-events: none;

  // the two-column grid (.options-two-column, above)
  >#options-content {
    // in the overlay's flow, rather than the floating panel's place under the button column
    position: relative;
    inset: auto;
    width: 100%;
    max-width: 400px;
    // (it doesn't scroll, for the X's sake: it's short enough for any phone held upright, and a phone on its side
    // has the side-panel layout instead, with the floating panel)
    max-height: 100%;
    padding: 4px 8px;
    pointer-events: auto;
    .options-two-column();
  }
}

// With the opacity slider down (opacitySliderShown), in its place: 8px above the drawer
.v-dialog.v-dialog--fullscreen>.v-overlay__content.above-bar.controls-overlay.no-slider {
  padding-bottom: calc(var(--drawer-bottom-height) - var(--bar-height) + 8px);
}

// Where there's room (controlsBesideSlider), at the bottom left instead, 8px above the drawer, 400px wide; the opacity
// slider's row makes room for it on its left (the box, and 1rem either side), so the slider sits to its right
.v-dialog.v-dialog--fullscreen>.v-overlay__content.above-bar.controls-overlay.beside-slider {
  align-items: flex-start;
  padding-bottom: calc(var(--drawer-bottom-height) - var(--bar-height) + 8px);

  >#options-content {
    width: 400px;
  }
}

#app.controls-beside-slider #credit-row {
  padding-left: calc(400px + 2rem);
}

// On phones (the bar's breakpoint), the sliders' names and values a size smaller and their rows 20px rather than 24px
// (still clear of the 12px thumbs), to keep the overlay short
@media (max-width: 600px) {
  .v-dialog.v-dialog--fullscreen>.v-overlay__content.above-bar.controls-overlay>#options-content {
    .options-adjust-sliders {
      font-size: 0.85em;
      column-gap: 6px;
      padding: 0;
    }

    .options-adjust-sliders .v-slider.v-input--horizontal .v-input__control {
      min-height: 20px;
    }
  }
}

// Every info sheet (the desktop drawer, the phone and tablet overlay, Tell Me More in the bottom drawer) starts its
// page at the top: without the empty 36px row TabbedSheet keeps above a sheet with hidden tabs, for its X. The X (placed
// on its own, 6px in) sits beside the page's title instead, which stops short of it. (.v-card and the doubled class
// outrank TabbedSheet's scoped rules and TabPage's 1em padding)
.info-sheet.cds-info-sheet.v-card {
  .cds-info-sheet-header {
    display: none;
  }

  #info-sheet-window {
    height: 100%;
  }

  // 12px rather than TabPage's 14px puts the first line where a tour card's is
  .tab-page {
    padding-top: 12px;
  }

  .tab-page h1 {
    padding-inline-end: 20px;
  }

  // The pages' scrollbar starts below the X (6px in, 22px tall): a scrollbar runs its box's full height, and only a
  // ::-webkit-scrollbar track's margin shortens it. Chrome ignores those once scrollbar-color is set, which the pages
  // inherit from html, so it's unset here (auto). Firefox has no way to shorten it, so it keeps the cyan bar, full height
  .tab-page {
    scrollbar-color: auto;

    &::-webkit-scrollbar {
      width: 8px;
    }

    &::-webkit-scrollbar-track {
      margin-top: 32px;
      background: transparent;
    }

    &::-webkit-scrollbar-thumb {
      background: rgba(var(--v-theme-primary), 0.6);
      border-radius: 4px;
    }

    @supports not selector(::-webkit-scrollbar) {
      scrollbar-color: rgb(var(--v-theme-color-tone-1)) transparent;
    }
  }
}

// In the bottom drawer, Tell Me More's X is up in the swipe strip, 6px below the drawer's light-cyan line, as the tour
// card's is (above); the sheet lets it show past its top edge (its pages scroll in their own window). It reaches 12px
// into the page, so the scrollbar starts 16px down
#drawer.drawer-bar .info-sheet {
  overflow: visible;

  #close-text-icon {
    top: -10px;
  }

  .tab-page::-webkit-scrollbar-track {
    margin-top: 16px;
  }
}

// The side drawer's controls (controlsInSideDrawer): in its flow at the bottom, under its content and across the
// drawer, rather than floating by the button column. A fixed height, sized to the compact panel with Adjust Image's
// sliders open (seven checkbox rows of 2 font sizes, the two 24px slider rows, the panel's 8px padding and 1px border
// top and bottom, 4px measured to spare, and 12px above and below it here). With the tour it's there with the
// controls closed too, so the Back/Next row above stays put as they open and close; with the info sheet, only while
// they're open (see its v-if). Without the headings and dividers, as in the phone overlay, to keep it short (the
// headings only hidden visually, so screen readers still announce each group).
#side-controls {
  flex: none;
  // last, under the info sheet as well as the tour (which comes before it in the page)
  order: 1;
  box-sizing: border-box;
  height: calc(14 * var(--default-font-size) + 2 * 24px + 18px + 4px + 24px);
  padding: 12px;

  #options-content {
    position: relative;
    inset: auto;
    width: auto;
    max-height: 100%;
    overflow-y: auto;

    .options-heading,
    .options-caption {
      position: absolute;
      width: 1px;
      height: 1px;
      padding: 0;
      overflow: hidden;
      clip-path: inset(50%);
      white-space: nowrap;
    }

    >.options-divider {
      display: none;
    }
  }
}

// the info sheet in the side drawer takes the room above the controls', as the tour does
#drawer.drawer-side #drawer-panels>.info-sheet {
  flex: 1 1 0;
  min-height: 0;
  height: auto;
}

// The tour's text is a size larger in the narrow side drawer (TourSheet's font-size), and its step dots smaller and
// closer, so a long tour's row of them fits beside Back and Next
#drawer.drawer-side #tour-location .tour-sheet .tour-dots {
  --tour-dot-max-spacing: 1.1rem;

  button.tour-dot {
    --tour-dot-size: 0.4rem;
  }
}

// Floating (desktop, and the side-panel layout), and in the side drawer: the two sliders one under the other, in the
// width the checkboxes give the panel, rather than side by side widening it (width 0, then stretched, so they add no
// width of their own)
#left-buttons #options-content .options-adjust-sliders,
#side-controls #options-content .options-adjust-sliders {
  grid-template-columns: auto minmax(0, 1fr) 3ch;
  width: 0;
  min-width: 100%;

  .bc-control+.bc-control>.bc-icon {
    margin-inline-start: 0;
  }
}

// "for selected objects" under Region Circle: only in the floating panel for now, not the phone and tablet overlay or
// the side drawer. It's part of the label, so it's read with it, but out of flow and centered under the label text, so
// the checkbox stays level with "Region Circle". Vuetify's .v-label clips its overflow, so that's opened up here, and
// the margin makes the note's room above the divider.
#options-content .options-note {
  display: none;
}

#left-buttons #options-content {
  .options-noted-label {
    position: relative;
  }

  .options-circle .v-label {
    overflow: visible;
  }

  .options-note {
    display: block;
    position: absolute;
    top: 100%;
    left: 50%;
    transform: translateX(-50%);
    white-space: nowrap;
    font-size: 0.75em;
    line-height: 1.2;
    opacity: 0.6;
  }

  .options-circle {
    margin-bottom: 1em;
  }
}

// the Adjust Image checkbox with its Reset to its right (the checkbox's row is taller than the Reset, so nothing moves
// as it comes and goes)
#options-content .options-adjust-row {
  display: flex;
  align-items: center;
  gap: 8px;

  >.v-input {
    flex: none;
  }
}

// the brightness and contrast Reset: in sentence case, as the panel's other text, rather than Vuetify's spaced-out
// capitals
.bc-reset.v-btn {
  text-transform: none;
  letter-spacing: normal;
}

.bc-reset.v-btn.bc-reset-hidden {
  visibility: hidden;
}


// Back and Next: the why-roman look in Roman colours -- a dark fill with a bright edge (the
// accent-color border, from TourSheet). The fill is darker than the box's own navy, which a
// dark-navy fill would just blend into.
.tour-sheet .tour-text-controls .v-btn {
  background-color: rgb(var(--v-theme-background-darker-navy));
  color: rgb(var(--v-theme-roman-light-cyan));
}


#tour-location.tour-docked {
  height: 100%;

  .tour-text {
    height: 100%;
    margin: 0;
  }
}

// Closing, the docked sheet goes at once rather than fading: the drawer lays itself out without the tour as soon as
// it's closed (tourNotFloating), so the sheet's first leaving frame had its Back/dots/Next row at the drawer's foot
// (side) or sliding down as the drawer shrank (bottom), and that frame stayed up for the ~0.4s the close keeps the
// page busy. Hidden from that first frame, and no fade to wait out. The floating box still fades. The id outranks
// Vuetify's !important duration
#tour-location.tour-docked.fade-transition-leave-active {
  visibility: hidden;
  transition-duration: 0s !important;
}

// Docked, the sheet fills the drawer, so it's drawn as the drawer rather than a card inside it: square, with one
// light-cyan edge on the side facing the sky. (The floating box keeps its corners and full border.) The ids
// outrank the .info-box and .object-selected rules.
#drawer #tour-location.tour-docked .tour-sheet.info-box {
  border: none;
  border-radius: 0;

  // TourSheet puts the X 6px in from a 2px border all round; with no border on these sides, 6px from the edge
  .tour-sheet-close {
    top: 6px;
    right: 6px;
  }
}

#drawer.drawer-bottom #tour-location.tour-docked .tour-sheet.info-box {
  border-top: 2px solid rgb(var(--v-theme-primary));

  .tour-sheet-close {
    top: 4px;
  }
}

// Along the bottom the card is a fixed height (drawerHeight), so its text is centred top to bottom in the room it
// has, rather than leaving a short step's spare lines all below it; and kept to a comfortable line length, so with
// the controls closed on a wide screen it's a block in the middle rather than one or two lines right across. The
// content is the text area's one child (a step's card, an object's card or a comparison's description); auto
// margins centre it, and drop to 0 when it overflows, so a long step still scrolls from its top.
#drawer.drawer-bottom #tour-location.tour-docked .tour-sheet {
  // about 67 characters a line
  --tour-text-max-width: calc(36 * var(--default-font-size));

  // the bottom row (Back, the dots and Next) the same width as the text, under it
  >.tour-text-controls {
    width: 100%;
    max-width: var(--tour-text-max-width);
    margin-inline: auto;
  }
}

#drawer.drawer-bottom #tour-location.tour-docked .tour-sheet .selected-info-scroll {
  display: flex;
  flex-direction: column;

  > :first-child {
    margin-top: auto;
  }

  // a title is one line of the card's text budget (drawerHeight), so it takes the body's line height rather than
  // its own taller one, which would push a title and two lines a few px past three and raise a scrollbar with
  // everything visible
  h3 {
    line-height: calc(1.5 * var(--default-font-size));
  }

  > :last-child {
    margin-bottom: auto;
  }

  >* {
    width: 100%;
    max-width: var(--tour-text-max-width);
    margin-inline: auto;
  }
}

// The side drawer opens on the left, beside the buttons that open it, so its sky-facing edge is its right one: down
// the drawer's whole height, the controls' room under the card included, so it's on the panels rather than the card
#drawer.drawer-side #tour-location.tour-docked .tour-sheet.info-box {
  // with no top border the text would start 4px down; the floating box's top padding instead
  --pad-top: 0.75rem;
}

#drawer.drawer-side #drawer-panels:has(#tour-location.tour-docked) {
  border-right: 2px solid rgb(var(--v-theme-primary));
}

// red for an object's card (the link to its label), in place of the cyan
#drawer.drawer-side #drawer-panels:has(#tour-location.tour-docked .tour-sheet.object-selected) {
  border-right: 3px solid rgb(var(--v-theme-highlight));
}

// an object's card keeps its red left edge, the link to its label
#drawer #tour-location.tour-docked .tour-sheet.info-box.object-selected {
  border-left: 3px solid rgb(var(--v-theme-highlight));
}

// along the bottom, the red goes on the sky-facing edge instead, in place of the cyan
#drawer.drawer-bottom #tour-location.tour-docked .tour-sheet.info-box.object-selected {
  border-left: none;
  border-top-color: rgb(var(--v-theme-highlight));
}

// and in the side drawer (on the left), on the drawer's sky-facing right edge instead (#drawer-panels, above)
#drawer.drawer-side #tour-location.tour-docked .tour-sheet.info-box.object-selected {
  border-left: none;
}

// Vuetify's own faint line on the drawer's sky-facing edge would double the cyan one; the info sheet keeps it
#drawer:has(#tour-location.tour-docked) {
  border-width: 0;
}

#app.bottom-drawer-open {

  .user-experience-teaser.attention-hook,
  #cds-user-experience.rating-root {
    bottom: calc(var(--drawer-bottom-height) + 5px);
  }
}

/* clear the floating tour, which is --tour-width wide at left: 1rem */
.v-overlay.gesture-preview-overlay.beside-floating-tour {
  padding-left: calc(min(var(--tour-width), var(--tour-max-width)) + 2rem);
}

.selected-info-tour h3 {
  min-height: 1em;
}

/* the object card's only border is red, on the box's left edge; the rest of the box border is transparent (see :border-color) */
/* .info-box in the selector beats the toolkit's scoped .info-box[data-v-…] border rule */
.tour-sheet.info-box.object-selected {
  border-left: 3px solid rgb(var(--v-theme-highlight));
  // Use John's glass concept but apply to dark background to visually associate with buttons and so white text is still readable when image behind is very bright.
  background: rgba(var(--v-theme-surface), 0.55);
  backdrop-filter: blur(10px);

  & .selected-object-header {
    display: inline;
    align-content: center;

    .v-btn {
      margin: 0;
      margin-left: 10px;
    }
  }

  & h3 {
    display: inline;
  }

  &.object-out-of-view {
    background: #616161;
  }
}

.comparison-picker {
  width: 330px;
  pointer-events: auto;
  flex-grow: 0;
}

.comparison-preview {
  width: 3rem;
  height: 2rem;
  margin-right: 0.5rem;
  border-radius: 3px;
  flex: none;
}

.selected-comparison-text-divider {
  margin: 5px 0;
}
</style>
