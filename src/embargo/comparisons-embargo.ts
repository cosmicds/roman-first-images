/** every comparison image, one place each; the public and embargoed versions keep the same order */
export const comparisonsWtmlFile = "./comparisons-embargo.wtml";

/** comparison key, tour<Name>-<N>-<tag>, to its place's index in the comparisons wtml and its names (shortName labels the slider) */
export const comparisons = {
  "tourF-zoom-webb": { iset: "IRS 3 Field (NIRCam image) [jwst]", name: "Sgr A* region (Webb)", shortName: "Webb" },
  "tourF-zoom-hst": { iset: "Galactic Centre [hubble]", name: "Sgr A* region (Hubble)", shortName: "Hubble" },
  "tourF-zoom-ground": { iset: "Stars around Sgr A* in July 2021 [eso]", name: "Stars around Sgr A* in July 2021", shortName: "Ground/AO" },
  "tourF-zoom-radio": { iset: "Sgr A West 3.6cm (Radio) [radio]", name: "Radio View of Sgr A* region", shortName: "VLA" },
  "tourF-zoom-xray": { iset: "Sagittarius A* Swarm [chandra]", name: "X-Ray view of Sgr A* region", shortName: "Chandra" },
  "tourF-wide-ground": { iset: "HAWK-I view of the Milky Way’s central region [eso]", name: "High resolution NIR view of Galactic Center", shortName: "Infrared (Ground)" },
  "tourF-wide-xray": { iset: "Galactic Center [chandra]", name: "X-Ray view of Galactic Center", shortName: "Chandra" },
  "tourF-wide-hst": { iset: "Milky Way [hubble]", name: "Hubble view of Galactic Center", shortName: "Hubble" },
  "tourF-wide-radio": { iset: "Galactic Center 90cm (Radio) [radio]", name: "Radio view of Galactic Center", shortName: "Radio" },
  "tourF-wide-spitzer": { iset: "Milky Way [hubble+spitzer]", name: "Hubble + Spitzer view of Galactic Center", shortName: "Hubble + Spitzer" },
  "tourF-brick-webb": { iset: "JWST Brick with stars", name: "The Brick (Webb)", shortName: "Webb" },
  "tourF-arches-hst": { iset: "Arches Cluster [hubble]", name: "Arches Cluster (Hubble)", shortName: "Hubble" },
  "tourF-sgrb2-webb": { iset: "Sagittarius B2 (MIRI image) [jwst]", name: "Sagittarius B2 (Webb MIRI)", shortName: "Webb" },
  
  "tourB-1-hst": { iset: "Cosmic Cliffs (Hubble)", name: "Cosmic Cliffs (Hubble)",shortName: "Hubble" },
  "tourB-1-jwst": { iset: "Cosmic Cliffs (Webb)", name: "Cosmic Cliffs (Webb)",shortName: "Webb" },
  
  "tourC-1": { iset: "N119 in the Large Magellanic Cloud [eso]", name: "Supernova Remnant N119", shortName: "Ground" },
  "tourC-2": { iset: "N132D [chandra]", name: "Supernova Remnant N132D", shortName: "Chandra (X-ray)" },
  "tourC-4-hubble": { iset: "Large Magellanic Cloud NGC 1898 [hubble]", name: "NGC 1898", shortName: "Hubble" },
  "tourC-5-chandra": { iset: "SNR 0519-69.0 [chandra]", name: "Supernova Remnant SNR 0519-69.0", shortName: "Chandra" },
  "tourC-ground": { iset: "The Large Magellanic Cloud revealed by VISTA [eso]", name: "LMC from the ground", shortName: "Ground" },
  
  "tourD-1-hst": { iset: "Orion Nebula (Hubble)", name: "Orion Nebula (Hubble)",shortName: "Hubble" },
  
  "tourE-hubble": { iset: "The Dusty Galaxy NGC 1316 [hubble]", name: "Dusty Galaxy NGC 1316 (Hubble)", shortName: "Hubble"},
  "tourE-radio": {iset: "Famous Fornax Galaxy [radio]", name: "Fornax A Radio Jets", shortName: "Radio Jets"},
  "tourE-ground": {iset: "Revealing the galactic secrets of NGC 1316 [eso]", name: "Fornax Cluster", shortName: "Ground"},

  "tourA-euclid": { iset: "DO NOT USE EUCLID", name: "DO NOT USE EUCLID", shortName: "noEuclid"},

} as const;

export type ComparisonKey = keyof typeof comparisons;
