/** the splash screen's "What's new" list, newest first. `html` is rendered as HTML, so it can hold links */
export interface Change {
  date: string;
  html: string;
}

export const changes: Change[] = [
  {
    date: "2026-12-23",
    html: [
      "<strong>Getting started</strong>",
      "<ul>",
      "<li><strong>Choose how to begin:</strong> take a guided tour, or explore the images on your own.</li>",
      "<li><strong>Gesture hints</strong> show how to pan, zoom and rotate, with a version for mouse and keyboard.</li>",
      "</ul>",
      "<strong>Exploring the sky</strong>",
      "<ul>",
      "<li><strong>Home button:</strong> one click takes you back to the full image.</li>",
      "<li><strong>Share this view:</strong> a link or QR code opens the app to exactly what you're looking at. You can also download the view as an image.</li>",
      "<li><strong>Sky coordinates:</strong> show the RA and Dec at the center of the view, with a crosshair.</li>",
      "<li><strong>Keyboard controls:</strong> rotate the view with the keyboard (new), and zoom and pan more smoothly.</li>",
      "</ul>",
      "<strong>Images and content</strong>",
      "<ul>",
      "<li><strong>Abell 3128 grism view:</strong> switch between the color image and the grism image, which spreads each object's light into a spectrum.</li>",
      "<li><strong>Galactic Center tour</strong> added.</li>",
      "<li><strong>Updated image credits</strong>, a new tour step about the sky buttons, and a refreshed User Guide.</li>",
      "</ul>",
      "<strong>Comparing telescopes</strong>",
      "<ul>",
      "<li><strong>Comparison image menu:</strong> browse every image from other telescopes for the current Roman image, and jump straight to one.</li>",
      "<li><strong>Object cards</strong> now provide credits and links to more information about the comparison images.</li>",
      "</ul>",
      "<strong>And more</strong>",
      "<ul>",
      "<li><strong>Easier on phones and tablets</strong>, with a layout that works better in both portrait and landscape.</li>",
      "<li><strong>Many smaller improvements:</strong> steadier labels, settings that are remembered, and other bug fixes and polish.</li>",
      "</ul>",
    ].join(""),
  },
];
