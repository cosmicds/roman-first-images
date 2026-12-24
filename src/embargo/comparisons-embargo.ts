/** every comparison image, one place each; the public and embargoed versions keep the same order */
export const comparisonsWtmlFile = "./comparisons-embargo.wtml";

/** comparison key, tour<Name>-<N>-<tag>, to its place's index in the comparisons wtml and its names (shortName labels the slider) */
export const comparisons = {
  "tourF-zoom-webb": { iset: "IRS 3 Field (NIRCam image) [jwst]", name: "Sgr A* region (Webb)", shortName: "Webb", menuName: "Webb (Infrared)" },
  "tourF-zoom-hst": { iset: "Galactic Centre [hubble]", name: "Sgr A* region (Hubble)", shortName: "Hubble", menuName: "Hubble (Infrared)" },
  "tourF-zoom-ground": { iset: "Stars around Sgr A* in July 2021 [eso]", name: "Stars around Sgr A* in July 2021", shortName: "Ground/AO", menuName: "Ground/AO (Infrared)" },
  "tourF-zoom-radio": { iset: "Sgr A West 3.6cm (Radio) [radio]", name: "Radio View of Sgr A* region", shortName: "Radio", menuName: "VLA (Radio)" },
  "tourF-zoom-xray": { iset: "Sagittarius A* Swarm [chandra]", name: "X-Ray view of Sgr A* region", shortName: "Chandra", menuName: "Chandra (X-ray)" },
  "tourF-wide-ground": { iset: "HAWK-I view of the Milky Way’s central region [eso]", name: "High resolution NIR view of Galactic Center", shortName: "Ground", menuName: "Ground (Infrared)" },
  "tourF-wide-xray": { iset: "Galactic Center [chandra]", name: "X-Ray view of Galactic Center", shortName: "Chandra", menuName: "Chandra (X-ray)" },
  "tourF-wide-hst": { iset: "Milky Way [hubble]", name: "Hubble view of Galactic Center", shortName: "Hubble", menuName: "Hubble (Infrared)" },
  "tourF-wide-radio": { iset: "Galactic Center 90cm (Radio) [radio]", name: "Radio view of Galactic Center", shortName: "Radio", menuName: "MeerKAT (Radio)" },
  "tourF-wide-spitzer": { iset: "Milky Way [hubble+spitzer]", name: "Hubble + Spitzer view of Galactic Center", shortName: "Hubble/Spitzer", menuName: "Hubble + Spitzer (Infrared)" },
  "tourF-brick-webb": { iset: "JWST Brick with stars", name: "The Brick (Webb)", shortName: "Webb", menuName: "Webb (Infrared)" },
  "tourF-arches-hst": { iset: "Arches Cluster [hubble]", name: "Arches Cluster (Hubble)", shortName: "Hubble", menuName: "Hubble (Infrared)" },
  "tourF-sgrb2-webb": { iset: "Sagittarius B2 (MIRI image) [jwst]", name: "Sagittarius B2 (Webb MIRI)", shortName: "Webb", menuName: "Webb (Infrared)" },
  
  "tourB-1-hst": { iset: "Cosmic Cliffs (Hubble)", name: "Cosmic Cliffs (Hubble)",shortName: "Hubble", menuName: "Hubble (Visible)" },
  "tourB-1-jwst": { iset: "Cosmic Cliffs (Webb)", name: "Cosmic Cliffs (Webb)",shortName: "Webb", menuName: "Webb (Infrared)" },
  
  "tourC-1": { iset: "N119 in the Large Magellanic Cloud [eso]", name: "Supernova Remnant N119", shortName: "Ground", menuName: "Ground (Visible)" },
  "tourC-2": { iset: "N132D [chandra]", name: "Supernova Remnant N132D", shortName: "Chandra", menuName: "Chandra (X-ray)" },
  "tourC-4-hubble": { iset: "Large Magellanic Cloud NGC 1898 [hubble]", name: "NGC 1898", shortName: "Hubble", menuName: "Hubble (Visible)" },
  "tourC-5-chandra": { iset: "SNR 0519-69.0 [chandra]", name: "Supernova Remnant SNR 0519-69.0", shortName: "Chandra", menuName: "Chandra (X-ray)" },
  "tourC-ground": { iset: "The Large Magellanic Cloud revealed by VISTA [eso]", name: "LMC from the ground", shortName: "Ground", menuName: "Ground (Infrared)" },
  
  "tourD-1-hst": { iset: "Orion Nebula (Hubble)", name: "Orion Nebula (Hubble)",shortName: "Hubble", menuName: "Hubble (Visible)" },
  
  "tourE-hubble": { iset: "The Dusty Galaxy NGC 1316 [hubble]", name: "Dusty Galaxy NGC 1316 (Hubble)", shortName: "Hubble", menuName: "Hubble (Visible)" },
  "tourE-radio": {iset: "Famous Fornax Galaxy [radio]", name: "Fornax A Radio Jets", shortName: "Radio", menuName: "VLA (Radio)" },
  "tourE-ground": {iset: "Revealing the galactic secrets of NGC 1316 [eso]", name: "Fornax Cluster", shortName: "Ground", menuName: "Ground (Visible)" },

  "tourA-euclid": { iset: "DO NOT USE EUCLID", name: "DO NOT USE EUCLID", shortName: "noEuclid"},

} as const;

export type ComparisonKey = keyof typeof comparisons;
