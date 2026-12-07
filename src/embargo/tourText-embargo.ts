import type { TourText } from "../types";

export const tourFText = {
  "title": "Galactic Center",
  "initialPosition": { "raDeg": 266.4135403320895, "decDeg": -29.008908814578778, "zoomDeg": 0.11789737310886025, "rollDeg": 0 },
  "intro": { "text": [
    "The center of our galaxy is a treasure trove of stars."] },
  "zoom-out": { "text": [
    "Roman can see so much of the sky in just a few pointings."] },
  "zoom-in": { "text": [
    "Use the slider to compare Hubble's view with Roman's."] },
  "explore": { "text": [
    "Click on an object to learn more and see other image comparisons."] },
  "where-next": { "text": [
    "{icon:lightbulb} Learn more about this image", "{icon:info} Roman Science / User Guide", "{icon:images} Pick another image.  Happy Exploring!"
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
    `Press {icon:sliders} to open this Control Box. Check "Roman View" to see how much sky Roman can cover in one pointing. Compare it with Hubble and Webb's Views.`
  ]},
  
  "slider": { "text": [
    `Use the opacity slider to compare Roman's visible and infrared view with a visible "night sky" background.`
  ]},
  
  "hubble-slide": { "text": [
    "Some regions have images from other telescopes that you can compare with Roman's, like this view from Hubble of the Cosmic Cliffs."
  ] },

  "compare": { "text": [
    "Points of Interest with multiple comparison images let you decide what to look at.",
    "Click the label next to the slider to change the comparison images"
  ] },

  "objects": { "text": [
    `Click labels of Points of Interest to learn more.`, 
    `Regions with comparison images from other telescopes show an image icon.`
  ]},
  
  "where-next": { "text": [
    "{icon:lightbulb} Learn more about this image", "{icon:info} Roman Science / User Guide", "{icon:images} Pick another image.  Happy Exploring!"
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
    "Roman can see so much of the sky in just a few of it's fields of view. Incredibly, this image was taken before it was full focused, so future views will be even sharper!"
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
    `Press {icon:sliders} to open this Control Box. Check "Roman View" to see how much sky Roman can cover in one pointing. Compare it with Hubble and Webb's Views.`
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
    `Press {icon:sliders} to open this Control Box. Check "Roman View" to see how much sky Roman can cover in one pointing. Compare it with Hubble and Webb's Views.`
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
    "Roman will enable to precise study of distant galaxies and the stars around them. This galaxy, Fornax A is......"] },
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
    "Abell 3128 is an extremeley rich clusters of galaxies 800 million light years away. Roman illumintates the stars in the distant outskirts of the galaxies and you can see individual stars bright stars"] },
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
