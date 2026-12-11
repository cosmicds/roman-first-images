/** the splash screen's "What's new" list, newest first. `html` is rendered as HTML, so it can hold links */
export interface Change {
  date: string;
  html: string;
}

export const changes: Change[] = [
  {
    date: "2026-12-11",
    html: "Choose how to start: take a guided tour, or explore the images on your own.",
  },
];
