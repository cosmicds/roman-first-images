import type { TourText } from "../types";

export const tourFText = {
  "title": "Galactic Center",
  "initialPosition": { "raDeg": 266.99182248958016, "decDeg": -28.961295619770308, "zoomDeg": 0.5 / 0.9, "rollDeg": 30.424058921446846, "widthDeg": 24.50646811385112 / 0.9 },
  "fullImageStraight": { "raDeg": 266.99182248958016, "decDeg": -28.961295619770308, "zoomDeg": 20.60771182301117 / 0.9, "rollDeg": 30.424058921446846, "widthDeg": 24.50646811385112 / 0.9 },
  "sgrAPosition": { "raDeg": 266.4156211252523, "decDeg": -29.007614777920917, "zoomDeg": 1.2426965982429472 / 0.9, "rollDeg": 30.424058921446846 },
  "intro": { "text": [
    // "(New here? The Carina Nebula tour shows you how to use this app. Press {icon:images} in the button bar to pick it.)",
    "The center of our Milky Way Galaxy is a treasure trove of stars. Roman captured 300 MILLION in this one image alone."
  ] },
  "roman-explore": { "text": [
    "There are 10 billion pixels in this image—more than one for every human on Earth!", "Pan around this interactive view, and zoom in to see all the detail Roman captured."
  ] },
  "roman-fov": { "text": [
    `Check "Roman" to turn on its camera outline.`,
    "How many Roman pointings do you think it took to make this image? Imagine how many pointings Webb or Hubble would need to make the same image!"
  ] },
  "slider": { "text": [
    "Compare Roman's view with the background sky. Thick dust prevents visible light from reaching us, but infrared light, which Roman sees, gets through much of it. Notice how many more stars can be seen by Roman compared with the visible background image."
  ] },
  "compare": { "text": [
    "Sagittarius A*, the black hole at the center of our galaxy, is one of the best-studied parts of our sky.",
    "Click the label next to the slider to see it in other kinds of light, from radio waves to X-rays."
  ] },
  "explore": { "text": [
    "Click labels of Points of Interest to learn more. Happy Exploring!",
  ] },
} satisfies TourText;

export const tourBText = {
  "title": "Carina's Cosmic Landscape",

  "intro": { "text": [
    "This is the Carina Nebula, as seen by the Nancy Grace Roman Space Telescope."]},
  
  "famousImage": { "text": [
    `New stars are being born in these iconic "Cosmic Cliffs," made famous by the Hubble & Webb Space Telescopes. The yellow (Hubble) and orange (Webb) outlines show the regions they photographed.`
  ] },
  
  "zoom-out": { "text": [
    "Roman can see so much of the sky in just a few pointings."
  ] },
  
  "roman-explore": { "text": [
    "Pan around this interactive view.", 
    "Zoom in and out to see all the details Roman captured!"
  ] },
  
  "roman-fov": { "text": [
    `Press {icon:sliders} to open this Control Box. Check "Roman" to turn on its camera outline and see how much sky it can cover in one pointing. Compare it with Hubble and Webb's views.`
  ]},
  
  "slider": { "text": [
    `Use the opacity slider to compare Roman's visible and infrared view with the background sky shown in visible light.`
  ]},
  
  "hubble-slide": { "text": [
    "Some regions have images from other telescopes that you can compare with Roman's, like this view from Hubble of the Cosmic Cliffs."
  ] },

  "compare": { "text": [
    "Points of Interest with multiple comparison images let you decide what to look at.",
    "Click the label next to the slider to change the comparison images."
  ] },

  "objects": { "text": [
    `Click labels of Points of Interest to learn more.`, 
    `Regions with comparison images from other telescopes show an image icon.`,
    `Press {icon:house} to reset view.`
  ]},
  
  "where-next": { "text": [
    "{icon:signs-post} Reopen this tour", "{icon:images} Pick another image.",
    "{icon:lightbulb} Learn more about this image", "{icon:info} Roman Science / User Guide" 
  ] },

  "last-slide": { "text": [
    "{icon:house} Reset view for image", "{icon:share-nodes} Find an awesome view? Share it!", "Happy Exploring!"
  ] },
  
  "initialPosition":
    { "raDeg": 159.4401863025994, 
      "decDeg": -58.621900737823374, "zoomDeg": 2.656857872491982, "rollDeg": 103.24699468257447 },

  "hubbleWebbZoomPosition": 
    { "raDeg": 159.21118560745913, "decDeg": -58.61926542598763, "zoomDeg": 0.8465567964523185, "rollDeg": 103.24699468257447 },

  "fullImageIPRotation": 
    { "raDeg": 159.21118560745913, "decDeg": -58.61926542598762, "zoomDeg": 9.30995263798593, "rollDeg": 103.24699468257447, "portraitZoomDeg": 8.549084148747415 },

  "fullImageStraight":
    { "raDeg": 159.56370572196488, "decDeg": -58.582559643596305, "zoomDeg": 9.30995263798593, "rollDeg": 169.82469047677625, "portraitZoomDeg": 8.549084148747415,  },

  "hubblePosition":
     { "raDeg": 159.23586360000002, "decDeg": -58.63687349999999, "zoomDeg": 0.7740399110467737, "rollDeg": 99.86654369130252 },

  "webbPosition":
    { "raDeg": 159.2130372989585, "decDeg": -58.62016759655854, "zoomDeg": 0.955011115890414, "rollDeg": 103.36158624160043 },
} satisfies TourText;

export const tourCText = {
  "title": "Large Magellanic Cloud",
  "initialPosition": { "raDeg": 79.66163135413808, "decDeg": -69.27106115561129, "zoomDeg": 0.08733536371531969, "rollDeg": 0 },
  "intro": { "text": [
    "In this image, Roman reveals millions of individual stars in our galactic neighbor - the Large Magellanic Cloud (LMC)."
  ] },
  
  "zoom-out": { "text": [
    "Roman can see so much of the sky in just a few of its fields of view. Incredibly, this image was taken before it was fully focused, so future views will be even sharper!"
  ] },
  
  "zoom-in": { "text": [
    "Use the slider to compare Hubble's view with Roman's."
  ] },
  
  "explore": { "text": [
    "Click on an object to learn more and see other image comparisons."
  ] },

  "roman-explore": { "text": [
    "Pan around this interactive view.",
    "Zoom in and out to see all the details Roman captured!"
  ] },

  "roman-fov": { "text": [
    `Press {icon:sliders} to open this Control Box. Check "Roman" to see how much sky Roman can cover in one pointing. Compare it with Hubble and Webb's Views.`
  ]},

  "slider": { "text": [
    `Use the opacity slider to compare Roman's visible and infrared view with a visible "night sky" background.`
  ]},

  "compare": { "text": [
    "Use the slider to compare Hubble's view with Roman's."
  ] },

  "objects": { "text": [
    `Click labels of Points of Interest to learn more.`,
    `Regions with comparison images from other telescopes show an image icon.`
  ]},

  "where-next": { "text": [
    "{icon:lightbulb} Learn more about this image", "{icon:info} Roman Science / User Guide", "{icon:images} Pick another image.  Happy Exploring!"
  ] },
} satisfies TourText;

export const tourDText = {
  "title": "Great Orion Nebula",
  "initialPosition": { "raDeg": 83.84333461285718, "decDeg": -5.361636576343406, "zoomDeg": 2.4126988471658892, "rollDeg": 0 },
  "slide0End": { "raDeg": 83.84333461285718, "decDeg": -5.361636576343406, "zoomDeg": 0.5977572158283806, "rollDeg": 0 },
  "intro": { "text": [
    "The Great Orion Nebula is one of the most beloved parts of our night sky."] },
  "zoom-out": { "text": [
    "A whole host of stars are being born in this nebula, and Roman provides a terrific view."] },
  "zoom-in": { "text": [
    "Use the slider to compare Hubble's view with Roman's."] },
  "explore": { "text": [
    "Click on an object to learn more and see other image comparisons."] },
    
  "roman-explore": { "text": [
    "Pan around this interactive view.", 
    "Zoom in and out to see all the details Roman captured!"
  ] },
  
  "roman-fov": { "text": [
    `Press {icon:sliders} to open this Control Box. Check "Roman" to see how much sky Roman can cover in one pointing. Compare it with Hubble and Webb's Views.`
  ]},
  
  "slider": { "text": [
    `Use the opacity slider to compare Roman's visible and infrared view with a visible "night sky" background.`
  ]},
  
  "compare": { text: [
    "Use the slider to compare Roman and Hubble's views. Notice how many more stars are seen in Roman's image. The infrared light Roman detects can pass through the thick dust around new stars, while visible light cannot."
  ] },
  
  "objects": { "text": [
    `Click labels of Points of Interest to learn more.`, 
    `Regions with comparison images from other telescopes show an image icon.`
  ]},
  
  "where-next": { "text": [
    "{icon:lightbulb} Learn more about this image", "{icon:info} Roman Science / User Guide", "{icon:images} Pick another image.  Happy Exploring!"
  ] },
} satisfies TourText;

export const tourEText = {
  "title": "Giant Lenticular Galaxy",
  "initialPosition": { "raDeg": 50.67626086792143, "decDeg": -37.20534601413754, "zoomDeg": 0.32349727009402635, "rollDeg": 0 },
  "intro": { "text": [
    "Roman will enable the precise study of distant galaxies and the stars around them. This galaxy, Fornax A is......"] },
  "zoom-out": { "text": [
    "Roman can see so much of the sky in just a few pointings."] },
  "zoom-in": { "text": [
    "Use the slider to compare Hubble's view with Roman's."] },
  "explore": { "text": [
    "Click on an object to learn more."] },
  "where-next": { "text": [
    "{icon:lightbulb} Learn more about this image", "{icon:info} Roman Science / User Guide", "{icon:images} Pick another image.  Happy Exploring!"
  ] },
} satisfies TourText;

export const tourAText = {
  "title": "Galaxy Cluster Abell 3128",
  "initialPosition": {raDeg: 52.56884984769886, decDeg: -52.48755898877648, zoomDeg: 0.15704997060747927, rollDeg: -75.47796714578351},
  "intro": { "text": [
    "Abell 3128 is an extremely rich cluster of galaxies 800 million light years away. Roman illuminates the stars in the distant outskirts of the galaxies, and you can see individual bright stars."] },
  "zoom-out": { "text": [
    "Roman can see so much of the sky in just a few pointings."] },
  "zoom-in": { "text": [
    "Look at the clarity and detail in this image"] },
  "explore": { "text": [
    "Click on an object to learn more."] },
  "where-next": { "text": [
    "{icon:lightbulb} Learn more about this image", "{icon:info} Roman Science / User Guide", "{icon:images} Pick another image.  Happy Exploring!"
  ] },
} satisfies TourText;
