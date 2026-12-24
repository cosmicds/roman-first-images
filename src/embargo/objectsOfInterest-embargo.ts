import type { ObjectOfInterest } from "../tour/tourActions";

/** to create a new object of interest, simply find a view you like, run "getView() in the console, ad add it here" */
// galactic center
export const objectsOfInterestF: ObjectOfInterest[] = [
  {
    name: "Sagittarius A*",
    view: { "raDeg": 266.4156211252523, "decDeg": -29.007614777920917, "zoomDeg": 1.2426965982429472 / 0.9, "rollDeg": 120.55032009552541, "widthDeg": 1.5246983235771232 / 0.9 },
    description: "Herein lies the Milky Way galaxy's central black hole. It is one of the most studied regions of the entire night sky. You can compare Roman's image with views across the electromagnetic spectrum from radio to X-ray.",
    comparisons: [
      // in wavelength order, longest first
      'tourF-zoom-radio',
      'tourF-zoom-webb',
      // 'tourF-zoom-ground',
      'tourF-zoom-hst',
      'tourF-zoom-xray',
    ],
    labelTheta: 150,
    labelRadius: 0.12,
  },

  // Add if time: https://science.nasa.gov/asset/webb/milky-way-center-meerkat-and-webb/
  
  {
    name: "Galactic Center",
    "view": { "raDeg": 266.4029465428348, "decDeg": -28.972910487199474, "zoomDeg": 5.432127780542276 / 0.9, "rollDeg": 120.55032009552541, "widthDeg": 6.664825615649046 / 0.9 },
    description: "The center of our Milky Way is the closest place where we can study a supermassive black hole and its surroundings. Thick gas and dust clouds make it impossible to see towards the center in visible light. Images taken in radio, infrared, and X-rays provide insights on how our galaxy formed.",
    // in wavelength order, longest first
    comparisons: [
      'tourF-wide-radio',
      // 'tourF-wide-ground',
      'tourF-wide-hst',
      'tourF-wide-xray',
    ],
    labelTheta: 180,
    labelRadius: 0.6,
  },

  {
    name: "Galactic Center in X-ray",
    "view": { "raDeg": 266.365230139592, "decDeg": -29.107604095095795, "zoomDeg": 16.13424827820116 / 0.9, "rollDeg": 120.55032009552541, "widthDeg": 19.795548918965594 / 0.9 },
    description: "Chandra provides this panoramic X-ray view of the Galactic Center, showing it to be a dynamic and energetic place. Supernova remnants, black holes, and neutron stars are bathed in extremely hot gas around the Galactic Center.",
    comparisons: [
      'tourF-wide-xray',
    ],
    labelTheta: 210,
  },

  // {
  //   name: "Galactic Center (Ground IR)",
  //   view: {raDeg: 266.40427644428337, decDeg: -29.002189221296987, zoomDeg: 3.0909504823224143, rollDeg: -58.67087822139629, widthDeg: 3.792371384391236}, 
  //   description: "The Galactic Center region is part of the galaxy of great interest to astronomers for many really interesting reasons someone else will write :)",
  //   comparisons: [
  //     'tourF-wide-ground',
  //   ]
  // },
  {
    name: "Galactic Center (Radio)",
    view: { "raDeg": 266.4417123328699, "decDeg": -28.983023005640607, "zoomDeg": 15.579190325000754 / 0.9, "rollDeg": 120.55032009552541, "widthDeg": 19.11453318919745 / 0.9 },
    description: "This radio view of the Galactic Center from MeerKAT (a large radio array in South Africa) shows giant bubbles spanning over 1,000 light years, as well as around a thousand thin threads of radio light. They are evidence that our black hole may have been more active in the past than it is now.",
    comparisons: [
      'tourF-wide-radio',
    ]
  },
  {
    name: "The Brick",
    view: { "raDeg": 266.5342846958655, "decDeg": -28.71294625693734, "zoomDeg": 0.712005323041952 / 0.9, "rollDeg": 120.55032009552541, "widthDeg": 0.8735787351111897 / 0.9 },
    description: `“The Brick” is possibly the densest, most massive dark cloud in the entire Galaxy! Despite its large amount of mass, The Brick does not seem to be actively forming many new stars, so it remains dark and cold.`,
    comparisons: [
      'tourF-brick-webb',
    ],
    labelTheta: 90,
  },
  {
    name: "Densest Star Cluster",
    view: { raDeg: 266.4601940590005, decDeg: -28.8216643225, zoomDeg: 0.146476465093427 / 0.9, rollDeg: 120.55032009552541 },
    description: "Arches is the densest known star cluster in the Milky Way Galaxy. Within 1 light year, it contains 150 stars, all larger than the Sun. By comparison, the Sun's nearest neighbor is about 4 light years away.",
    comparisons: [
      'tourF-arches-hst',
    ],
    labelTheta: -90,
  },
  {
    name: "Huge Star-Forming Cloud",
    view: { "raDeg": 266.8342940238232, "decDeg": -28.398049426276465, "zoomDeg": 0.5731585668220207 / 0.9, "rollDeg": 92.81916281119346, "widthDeg": 0.7032238659162686 / 0.9 },
    description: `Sagittarius B2 is the most active and massive star-forming cloud in the Milky Way. 
    Webb's MIRI camera takes pictures using longer infrared wavelengths than Roman, capturing bright glowing clouds of warm dust and gas that appear dark to Roman.`,
    comparisons: [
      'tourF-sgrb2-webb',
    ]
  },
  {
    name: "Glowing Clouds",
    view: { "raDeg": 267.5848576637925, "decDeg": -28.888290027688534, "zoomDeg": 0.45851436163634884 / 0.9, "rollDeg": 120.55032009552541, "widthDeg": 0.562563766177062 / 0.9 },
    description: "These glowing clouds of hydrogen gas are lit up by hot young stars born inside them. Their ultraviolet light strips electrons from the hydrogen atoms, and the gas glows as they recombine.",
    radius: 0.0267,
  },
  // redundant and less pretty than the other one
  // {
  //   name: "Planetary Nebula",
  //   view: { raDeg: 267.601417, decDeg: -29.421806, zoomDeg: 0.03, rollDeg: 0 },
  //   description: "A shell of gas is thrown off by a dying Sun-like star. The star's exposed hot core lights up the shell. Despite the name, planetary nebulae have nothing to do with planets: early astronomers just thought their round shapes looked like planets.",
  //   radius: 0.0005,
  // },
  {
    name: "Open Cluster",
    view: { "raDeg": 266.5604900571626, "decDeg": -29.70039716093937, "zoomDeg": 0.2514462304086481 / 0.9, "rollDeg": 120.55032009552541, "widthDeg": 0.34531405033851503 / 0.9 },
    description: "Open clusters are groups of stars born together from the same cloud of gas, loosely held together by gravity. Over time the stars drift apart, so open clusters are usually young.",
    radius: 0.02,
  },
  {
    name: "Planetary Nebula",
    view: { raDeg: 266.4921269695611, decDeg: -30.199095992790973, zoomDeg: 0.054019772088687405 / 0.9, rollDeg: 121.98271458335226 },
    description: "A shell of gas thrown off by a dying Sun-like star. The star's exposed hot core lights up the shell. Despite the name, planetary nebulae have nothing to do with planets: early astronomers thought their round shapes looked like planets.",
  },
  {
    name: "Dusty Clouds",
    view: { "raDeg": 267.5220639326461, "decDeg": -28.898332405807572, "zoomDeg": 3.271645225520319 / 0.9, "rollDeg": 120.55032009552541, "widthDeg": 4.014070689292031 / 0.9 },
    description: "The dark regions threading throughout the stars are clouds of cold, dense gas and dust. New stars will be born in these clouds some day, and their energy and light will blow the clouds apart.",
  },
  // {
  //   name: "Hubble and Spitzer",
  //   view: {raDeg: 266.44796885275014, decDeg: -28.909469880363833, zoomDeg: 1.8251753503065207 / 0.9, rollDeg: -58.212511985291876, widthDeg: 2.2393573787691294 / 0.9},
  //   description: ".",
  //   comparisons: [
  //     'tourF-wide-spitzer',
  //   ]
  // }
];

// carina
export const objectsOfInterestB: ObjectOfInterest[] = [
  {
    name: "Cosmic Cliffs",
    view: { raDeg: 159.22444772054698, decDeg: -58.6285210535348, zoomDeg: 1 / 0.9, rollDeg: 101.18434662010341 },
    description: `
    The iconic "Cosmic Cliffs" were carved into the surrounding bubble of gas and dust by the hot young stars of the NGC 3324 open cluster. The "fingers" reaching in are patches where dust has slowed the erosion of the bubble wall.
    
    Compare Roman's view with Hubble and Webb! Roman captures a much larger image than either.
    `,
    // in wavelength order, longest first
    comparisons: ["tourB-1-jwst", "tourB-1-hst"],
  },
  {
    name: "Little Jewel Box",
    "view": { "raDeg": 158.94078960361753, "decDeg": -58.23098136614187, "zoomDeg": 0.8177352969894207 / 0.9, "rollDeg":  80.32868287734146 },
    description: "This is a young (~12 million years old) open cluster of about 100 stars that were born together. The bright orange star is a red supergiant that would have been born as one of the biggest, hottest stars in the cluster. They use up their energy the fastest, and this one has already evolved to a cool red supergiant. ",
  },
  {
    name: "Planetary Nebula",
    "view": { "raDeg": 159.335629, "decDeg": -58.995068, "zoomDeg": 0.09900745830000007 / 0.9, "rollDeg": 80.32868287734146 },
    description: "Roman's exquisite sensitivity allows us to see objects behind the Carina complex, like this planetary nebula, which is what remains when stars like the Sun die."
  },
  {
    name: "Star Formation",
    "view": { "raDeg": 159.41926860523222, "decDeg": -58.44424152135133, "zoomDeg": 0.3291779807244576 / 0.9, "rollDeg": 103.24699468257447 },
    description: `
    Inside this dark cloud you can see where stars are forming, with bright glowing jets of gas appearing to break out of the dark filament.
    
    Roman can see many such regions in the image, revealing the turbulent environments of these young stars. 
    `,
  },
  {
    name: "Ionized Bubble",
    "view": { "raDeg": 159.64718161284577, "decDeg": -58.04499979785385, "zoomDeg": 0.9, "rollDeg": 80.32868287734146 },
    radius: 0.9 / 12 / 2,
    description: `
    This is a small H II (pronounced "H-two") region of ionized hydrogen. Ultraviolet light from neighboring blue stars separates the protons and electrons. When they recombine, they send out the light we see here.
     
    Roman reveals many of these bubble-like structures. How many can you find? 
    `,
  },
  {
    id: "tourB-object1",
    name: "Gabriela Mistral Nebula",
    "view": {raDeg: 159.50186253469064, decDeg: -58.60825507775896, zoomDeg: 3 / 0.9, rollDeg: 80.32868287734146},
    description: "The home of the famous Cosmic Cliffs image is the Gabriela Mistral Nebula, a region of star formation in the Carina Nebula. The nebula is named after the Chilean poet Gabriela Mistral, who won the Nobel Prize in Literature in 1945.",
  },
];

// lmc
export const objectsOfInterestC: ObjectOfInterest[] = [
  {
    name: "Globular Cluster (Hubble)",
    "view": { "raDeg": 79.17795697076491, "decDeg": -69.6579685655916, "zoomDeg": 0.07196003600228633 / 0.9, "rollDeg": -14.725015334862185 },
    comparisons: ["tourC-4-hubble"],
    description: "This is the globular cluster NGC 1898. Globular clusters are some of the oldest known objects in the universe. Compare with the Hubble image of this cluster. Bear in mind that this LMC image was taken before Roman had stabilized its pointing and been fully focused.",
  },
  {
    name: "Globular Cluster",
    "view": { "raDeg": 79.65201245304604, "decDeg": -69.40702450933705, "zoomDeg": 0.3556879086744143 / 0.9, "rollDeg": 0 },
    description: "Globular clusters are some of the oldest known objects in the universe. How many others can you find?"
  },
  {
    name: "Spiral Shaped Nebula",
    "view": { "raDeg": 79.6626524917873, "decDeg": -69.24385251926991, "zoomDeg": 1.646526570527905, "rollDeg": 0 },
    comparisons: ["tourC-1"],
    description: "This spiral shaped nebula is called N119. How the nebula got its shape is not well understood.",
  },
  {
    name: "Background Galaxy",
    "view": { "raDeg": 80.11054667309406, "decDeg": -69.85678115193382, "zoomDeg": 0.1898952020184176, "rollDeg": -2.8647889756541174 },
    description: "Roman can peek through the LMC to background galaxies behind it. How many others can you find?"
  },
  {
    name: "Emission Nebula",
    "view": { "raDeg": 80.39594424674397, "decDeg": -69.68037581764932, "zoomDeg": 0.1927767337367851, "rollDeg": 0 },
    description: "This Roman image of the LMC is scattered with purple regions. Many, like this one, are large bubbles of hydrogen gas heated by stars."
  },
  {
    name: "Planetary Nebula",
    "view": { "raDeg": 79.68865341451499, "decDeg": -69.16987596649986, "zoomDeg": 0.026458253393018463, "rollDeg": 0 },
    description: "Generally much smaller than the large bubbles that comprise emission nebulae, are planetary nebulae, which are the remains of stars like our Sun after they die. "
  }
];

// orion
export const objectsOfInterestD: ObjectOfInterest[] = [
  {
    name: "Trapezium Cluster",
    "view": { "raDeg": 83.81848798450437, "decDeg": -5.388289675714808, "zoomDeg": 0.16244463802519296, "rollDeg": 0 },
    radius: 0.01,
    description: `The four stars in this trapezoid formation at the heart of the Orion Nebula are the brightest members of a young star cluster.
    
    Fade between Hubble's and Roman's views. Notice how much deeper you can see with Roman's infrared vision.`,
    comparisons: ["tourD-1-hst"],
    labelTheta: 180,
    labelRadius: 0.015
  },
  {
    name: "Dusty Disk",
    "view": { "raDeg": 83.79668364430256, "decDeg": -5.406565443537502,  "zoomDeg": 0.024029057915782564, "rollDeg": 0 }, 
    radius: 0.0015, // had to expand circle and zoom out because misalignment btw images means the hubble one falls outside the circle
    description: `The dark patch in the Hubble image is a dusty disk around a young star. Roman can see through the dust to reveal the young star within.
    
    (A small misalignment between the Hubble and Roman images is noticeable at these zoomed in views.)`, 
    comparisons: ["tourD-1-hst"],
    labelTheta: -90,
  },
  {
    name: "Kleinmann-Low Nebula",
    "view": { "raDeg": 83.80275378134183, "decDeg": -5.359636492348501, "zoomDeg": 0.4293115936717917 / 0.9, "rollDeg": 29.62191800826359 },
    description: `The red fingers emanating out in this close up view of the Orion Nebula were caused by an explosion set off some 500 years ago, possibly when a small cluster of young stars dispersed.
    Only one finger is visible in the Hubble image.`, 
    startOnRoman: true,
    comparisons: ["tourD-1-hst"],
    labelTheta: 90,
  },
  {
    name: "So Many Galaxies",
    "view": { "raDeg": 83.9140966983939, "decDeg": -5.606656609198847, "zoomDeg": 0.06008920597092275 / 0.9, "rollDeg": 30.194875803394442 },
    description: `Pan around the thinner regions of the Orion Nebula, and you will notice an ocean of distant galaxies lurking in the background.
    The galaxies do not appear at all in the Hubble image.`,
    comparisons: ["tourD-1-hst"],
    startOnRoman: true,
  },
  {
    name: "Spiral Galaxy",
    "view": { "raDeg": 84.474590545904, "decDeg": -5.395473021651245, "zoomDeg": 0.22308816764952794 / 0.9, "rollDeg": 30.194875803394442 },
    description: "A beautiful spiral galaxy is revealed through Orion's dust.",
  },
  
  {
    name: "Running Man Nebula",
    "view": { "raDeg": 83.88234862381103, "decDeg": -4.802654087437445, "zoomDeg": 2.285987409211436 / 0.9, "rollDeg": -62.910765905364315 },
    description: `The "Running Man Nebula" is a bright nebula that marks the top of Orion's sword. Observers think it has the shape of a person swinging their arms as they run.`,
  },
  {
    name: `Star-Forming Spine`,
    "view": { "raDeg": 83.87208882577085, "decDeg": -5.0710794728795285, "zoomDeg": 1.1751364041343924 / 0.9, "rollDeg": -18.048170546620817 },
    description: `Embedded in this dark dust lane, dozens of deeply embedded young stars are forming. Many are beginning to disrupt the cloud. 
    The dense cloud material is dark and red, but the young stars drive jets which excavate and light up bowl-shaped cavities, which appear a brighter yellow.`,
  },
  // Uncomment if we find out this is something of note.
  // {
  //   name: `Cool-looking Mystery Object`,
  //   "view": { "raDeg": 83.97919478729227, "decDeg": -5.655628116049759, "zoomDeg": 0.34380178228685765, "rollDeg": 30.194875803394442 },
  //   description: `Lorem ipsum`,
  // }
  
];

// fornax a
export const objectsOfInterestE: ObjectOfInterest[] = [
  {
    name: "Fornax A Radio Galaxy",
    view: { raDeg: 50.62522414365003, decDeg: -37.21514824668936, zoomDeg: 6.043814450790682 / 0.9, rollDeg: 0 },
    description: "These giant radio lobes are formed by jets powered by a black hole at the center of the host galaxy, NGC 1316. Electrons spiral around the tangled magnetic fields, glowing in radio light. This source gets its name because it is the brightest radio source in the constellation Fornax.",
    comparisons: ["tourE-radio"],
  },
  {
    name: "Dusty Galaxy Center",
    view: { "raDeg": 50.67317678014331, "decDeg": -37.20847092915316, "zoomDeg": 0.2746851969881924 / 0.9, "rollDeg": -57.353075292595605 },
    description: "At the center of this galaxy, NGC 1316, lies a supermassive black hole with a mass about 150 million times our Sun. You can see lanes of dust cutting across the center, likely from galaxies that have merged into NGC 1316, contributing new fuel for the black hole. The dust lanes are especially clear in the Hubble comparison image.",
    comparisons: ["tourE-hubble"],
  },
  {
    name: "A Calm Companion",
    view: { "raDeg": 50.688952423771525, "decDeg": -37.10184093052386, "zoomDeg": 1.0273363939621278 / 0.9, "rollDeg": -57.353075292595605 },
    description: "Scientists are uncertain whether this galaxy, NGC 1317, is interacting with its larger neighbor, or if they just look close together because they both lie along the same direction. The lack of distortion in the structure of NGC 1317 seems to indicate that these galaxies are not merging yet. Further analysis of the new Roman image may help shed more light on this question.",
  },
  {
    name: `Galaxy "Extras"`,
    "view": { "raDeg": 50.91412197848172, "decDeg": -36.89508455076595, "zoomDeg": 0.3021537166870116 / 0.9, "rollDeg": -57.353075292595605 },
    description: "This pretty group of background galaxies is threatening to steal the show.",
  },
  {
    name: `Galaxy Mergers`,
    "view": { "raDeg": 51.12826952013597, "decDeg": -37.01154699540281, "zoomDeg": 0.07040816439719881 / 0.9, "rollDeg": -57.353075292595605 },
    description: "At least three galaxies are in the process of merging. You can see the spiral arms unfurling and leaving tails of gas behind.",
  },
];


// abell 3128 cluster
export const objectsOfInterestA: ObjectOfInterest[] = [
  {
    name: "Jellyfish Galaxy",
    "view": { "raDeg": 52.58604592008851, "decDeg": -52.51700112148179, "zoomDeg": 0.11401127852723013 / 0.9, "rollDeg": -75.00017538262472 },
    description: `The interaction of these two galaxies is causing the gas and stars to be stripped away, making the top galaxy look like a jellyfish.`
  },
  {
    name: "Distant Galaxy Cluster",
    "view": { "raDeg": 52.74253744587628, "decDeg": -52.4688370329289, "zoomDeg": 0.3892692699148747 / 0.9, "rollDeg": -75.00017538262472 },
    description: `Behind A3128 is a much more distant galaxy cluster, at 5 billion light years away. Its galaxies are a different color from those in A3128 due to their light getting more redshifted.`
  },
  {
    name: "Gravitational Lens Arc",
    "view": {raDeg: 52.73619449244757, decDeg: -52.47127598178642, zoomDeg: 0.04216751551390705 / 0.9, rollDeg: -75.00017538262472},
    description: `A galaxy behind the Distant Galaxy Cluster appears as an arc because its light has been bent by the very strong gravity from the Distant Galaxy Cluster. This phenomenon is called "gravitational lensing."`
  },
  {
    name: "Galaxy with Shells",
    "view": { "raDeg": 53.04718581456632, "decDeg": -52.53114707887386, "zoomDeg": 0.09054561718483661 / 0.9, "rollDeg": -69.04141431326423 },
    description: "Galaxies that swallow up very small neighboring galaxies can develop these layered shells when the stars of the smaller galaxy fall past the center of the larger galaxy and swing back and forth, like marbles rolling in a tall bowl.",
  },
  {
    name: "Pretty Pair of Galaxies",
    "view": { "raDeg": 52.888183901288585, "decDeg": -52.732365814641824, "zoomDeg": 0.1951329756915035 / 0.9, "rollDeg": -69.04141431326423 },
    description: "The galaxy on the right looks like it's wearing colorful beads on a string across its top.",
  },
  {
    name: "Double-Ringed Barred Galaxy",
    "view": { "raDeg": 52.38620817290803, "decDeg": -52.45358887029342, "zoomDeg": 0.11689255818438382 / 0.9, "rollDeg": -75.00017538262472 },
    description: "On the left is a lenticular galaxy with inner and outer rings, next to another galaxy viewed from the side.",
  },
  {
    name: "Picture Perfect Spirals",
    "view": { "raDeg": 52.82682812636267, "decDeg": -52.2039588136425, "zoomDeg": 0.08084791759445212 / 0.9, "rollDeg": -75.00017538262472 },
    description: "When galaxies overlap in the sky like these two, it can be hard to tell if they are actually close together or if they only look that way because they lie in the same direction. These two galaxies may collide eventually, unraveling the spiral arms and distorting their shapes, but their seemingly intact structure hints that this process has not begun yet.",
  },
  {
    name: "Galactic Chaos",
    "view": { "raDeg": 52.34740474157934, "decDeg": -52.94260556088552, "zoomDeg": 0.3208464892981143 / 0.9, "rollDeg": -75.00017538262472 },
    description: "So much is happening in this region. The group of colliding galaxies to the right is leaving behind a trail of gas.",
  },
  
];
