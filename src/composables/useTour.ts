import { computed, Ref, ref, watch } from "vue";

function clamp(value: number, minValue: number, maxValue: number): number {
  return Math.min(maxValue, Math.max(minValue, value));
}

type TourStepSetupFunction<O> = (step: number, oldStep?: number, options?: O) => Promise<void>;

export interface TourSheetProps<O extends BaseTourStepOptions & Partial<O>, S extends BaseTourStepContent<O>> {
    /** The tour object to use in the component. */
    tour: Tour<O, S>;
    /** Whether to apply small-size classes to the component. */
    smallSize?: boolean;
    /** Whether to show the tour step dots. */
    showBreadcrumbs?: boolean;
    /** Whether to show the next button on the last tour step. */
    showNextOnLastStep?: boolean;
    /** Whether to show the back button on the first tour step. */
    showBackOnFirstStep?: boolean;
    /** The text to use for the "Next" buttons */
    nextText?: string;
    /** The text to use for the "Back" buttons */
    backText?: string;
    /** If true, the next button is disabled. */
    disableNext?: boolean;
    /** If true, the previous button is disabled. */
    disablePrevious?: boolean;
    /** Whether to show the close icon in the corner*/
    showClose?: boolean;
    /**
     * Whether to show the Back/Next row.
     * Set to off for callers to only show the box -
     * `controls` slot won't do it, since a slot rendering nothing falls back to
     * its default content
     */
    showControls?: boolean;
    /** The color to use for the buttons and active dot. Should be a valid CSS color. */
    accentColor?: string;
    /** The color to use for the border. Should be a valid CSS color */
    borderColor?: string;
    /** The color to use for the card background. Should be a valid CSS color. */
    backgroundColor?: string;
    /** The color to use for the text. Should be a valid CSS color. */
    textColor?: string;
    /** The size to use for the font. Should be a valid CSS font size. */
    fontSize?: string;
}

export interface BaseTourStepContent<O extends BaseTourStepOptions & Partial<O>> {
  id: string;
  title: string;
  text: string[];
  instaText?: string;
  setup?: TourStepSetupFunction<O>;
}

export interface UseTourOptions<O extends BaseTourStepOptions & Partial<O>, S extends BaseTourStepContent<O>> {
  steps: S[];
  initialStep?: number;
  /** run the initial step's setup() as soon as the tour is created. Default: false */
  autostart?: boolean;
  /** steps Next and Back pass over, checked as they're used (the dots and goToStep still go to them) */
  skip?: (step: S) => boolean;
}

export interface BaseTourStepOptions {
  force?: boolean;
  instant?: boolean;
}

export interface Tour<O extends BaseTourStepOptions & Partial<O>, S extends BaseTourStepContent<O>> {
  stepID: Ref<string>;
  stepIndex: Ref<number>;
  steps: S[];
  length: number;
  stepContent: Ref<S>;
  /** no step after this one that Next would go to */
  onLastStep: Ref<boolean>;
  /** false for a step Next and Back pass over (UseTourOptions.skip), unless it's the current one: for the dots */
  stepShown: (index: number) => boolean;
  goToStep: (step: number, options?: O) => Promise<void>;
  next: () => Promise<void>;
  previous: () => Promise<void>;
};

export function useTour<O extends BaseTourStepOptions & Partial<O>, S extends BaseTourStepContent<O>>(options: UseTourOptions<O,S>): Tour<O,S> {
  const steps = options.steps;
  const stepNumber = clamp(options.initialStep ?? 0, 0, steps.length - 1);
  const stepIndex = ref(stepNumber);
  const stepContent = computed(() => steps[stepIndex.value]);
  const length = steps.length;

  const stepID = computed({
    get(): string {
      return steps[stepIndex.value].id;
    },
    set(id: string) {
      const index = steps.findIndex(s => s.id === id);
      if (index > -1) {
        stepIndex.value = index;
      } else {
        console.warn(`No step found with ID ${id}`);
      }
    }
  });

  // Every change of step runs the new step's setup here, once: Next and Back, the dots, goToStep, and code that
  // sets stepIndex or stepID. goToStep passes its options through pendingOptions. The watch is synchronous so
  // they're picked up by the change they belong to.
  let pendingOptions: O | undefined;
  watch(stepIndex, (newStep: number, oldStep: number) => {
    const options = pendingOptions;
    pendingOptions = undefined;
    if (newStep < 0 || newStep >= steps.length) {
      console.warn(`No step ${newStep}`);
      return;
    }
    runSetup(newStep, oldStep, options);
  }, { flush: "sync" });

  // A step's camera move is written to start where the step before it ends, so it only plays when advancing by
  // one (Next). Arriving any other way (Back, the dots, a jump) snaps to where the step ends. A caller's own
  // `instant` wins.
  function runSetup(step: number, oldStep: number | undefined, options?: O): Promise<void> {
    const setup = steps[step].setup;
    if (!setup) {
      return Promise.resolve();
    }
    const instant = options?.instant ?? step !== (oldStep ?? -1) + 1;
    return setup(step, oldStep, { ...options, instant } as O);
  }

  async function goToStep(newStep: number | string, options?: O) {
    const index = typeof newStep === "number" ? clamp(newStep, 0, steps.length - 1) : steps.findIndex(s => s.id === newStep);
    if (index < 0) {
      console.warn(`No step found with ID ${newStep}`);
      return;
    }
    if (index === stepIndex.value) {
      // already there: only `force` runs the step again
      if (options?.force) {
        return runSetup(index, index, options);
      }
      return;
    }
    pendingOptions = options;
    stepIndex.value = index;
  }

  if (options.autostart) {
    runSetup(stepIndex.value, undefined);
  }

  // the step Next (direction 1) or Back (-1) goes to from `from`, passing over skipped ones; -1 if there's none
  function stepAfter(from: number, direction: 1 | -1): number {
    for (let index = from + direction; index >= 0 && index < steps.length; index += direction) {
      if (!options.skip?.(steps[index])) {
        return index;
      }
    }
    return -1;
  }
  const onLastStep = computed(() => stepAfter(stepIndex.value, 1) === -1);
  function stepShown(index: number): boolean {
    return index === stepIndex.value || !options.skip?.(steps[index]);
  }

  async function next() {
    const index = stepAfter(stepIndex.value, 1);
    if (index !== -1) {
      // passing over skipped steps is still Next, so the step's camera move plays (see runSetup)
      pendingOptions = { instant: false } as O;
      stepIndex.value = index;
    }
  }

  async function previous() {
    const index = stepAfter(stepIndex.value, -1);
    if (index !== -1) {
      stepIndex.value = index;
    }
  }

  return {
    steps,
    stepIndex,
    stepID,
    length,
    stepContent,
    onLastStep,
    stepShown,
    goToStep,
    previous,
    next,
  };

}
