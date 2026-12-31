export type PieceCategory = "bridal-gold" | "diamond" | "silver" | "daily-wear";

export type Model3DType = "earrings" | "necklace" | "jhumkas" | "bangles" | "ring";

export interface JewelleryProduct {
  id: string;
  slug: string;
  name: string;
  moment: string;
  sceneNumber: string;
  sceneCopy: string;
  category: PieceCategory;
  categoryLabel: string;
  priceUsd: number;
  summary: string;
  storyNote: string;
  productImage: string;
  modelImage: string;
  imageAlt: string;
  modelImageAlt: string;
  /** Clearly labels editorial mood scenes generated with AI */
  editorialIsAi: boolean;
  /** Specs (no invented third-party certificates or fake scarcity) */
  metalPurity: string;
  weightGrams: string;
  dimensions: string;
  stoneDetails: string;
  hallmarkNote: string;
  careNote: string;
  /** 3D procedural counterpart key */
  model3d: Model3DType;
  /** Interactive studio viewing angles for the 360° viewer */
  spinViews: { label: string; angleDeg: number; scale: number; brightness: number; filter?: string }[];
}

export const PRODUCTS: JewelleryProduct[] = [
  {
    id: "noor-drops",
    slug: "noor-drop-earrings",
    name: "Noor Drop Earrings",
    moment: "Morning Light",
    sceneNumber: "01",
    sceneCopy: "Some things are felt before they are worn.",
    category: "daily-wear",
    categoryLabel: "Gold & Diamond Earrings",
    priceUsd: 1480,
    summary:
      "Sculpted 22k antique-finish gold teardrops holding soft-cut natural diamonds and a single pearl drop.",
    storyNote:
      "Designed to sit lightly against the jawline and catch the first slant of morning window light without demanding the room.",
    productImage: "/images/product-earrings.jpg",
    modelImage: "/images/scene-1-earrings.jpg",
    imageAlt:
      "Noor Drop Earrings in 22k antique gold with diamond accents photographed on deep charcoal slate",
    modelImageAlt:
      "Editorial mood scene of an adult woman opening a velvet box containing gold drop earrings in morning light",
    editorialIsAi: true,
    metalPurity: "22K Yellow Gold (916) · Satin antique finish",
    weightGrams: "11.4 g (pair, approx.)",
    dimensions: "38 mm drop × 14 mm width",
    stoneDetails: "Natural diamonds (~0.42 ct total), freshwater pearl drop",
    hallmarkNote: "Assay purity mark stamped on post back; full stone dossier provided on enquiry",
    careNote: "Store in the lined box away from perfume. Wipe gently with dry chamois after wear.",
    model3d: "earrings",
    spinViews: [
      { label: "Front 0°", angleDeg: 0, scale: 1, brightness: 1.0 },
      { label: "Three-Quarter 45°", angleDeg: 45, scale: 1.02, brightness: 1.06 },
      { label: "Profile 90°", angleDeg: 90, scale: 0.96, brightness: 0.96 },
      { label: "Rear Clasp 180°", angleDeg: 180, scale: 0.98, brightness: 0.92 },
      { label: "Left Quarter 270°", angleDeg: 270, scale: 0.97, brightness: 1.04 },
      { label: "Three-Quarter 315°", angleDeg: 315, scale: 1.02, brightness: 1.08 },
    ],
  },
  {
    id: "viraaj-collar",
    slug: "viraaj-heirloom-necklace",
    name: "Viraaj Heirloom Necklace",
    moment: "Memory",
    sceneNumber: "02",
    sceneCopy: "Given once. Kept always.",
    category: "bridal-gold",
    categoryLabel: "Bridal Gold Collar",
    priceUsd: 4850,
    summary:
      "Graduated 22k antique gold links joined with delicate filigree and quiet bezel-set diamond points.",
    storyNote:
      "Articulated to follow the collarbone comfortably through hours of celebration, then lie flat inside its velvet keep.",
    productImage: "/images/product-necklace.jpg",
    modelImage: "/images/scene-2-necklace.jpg",
    imageAlt:
      "Viraaj Heirloom Necklace in 22k antique gold and graduated diamonds resting on warm black velvet",
    modelImageAlt:
      "Editorial mood scene of a mother fastening an antique gold collar necklace on her adult daughter",
    editorialIsAi: true,
    metalPurity: "22K Yellow Gold (916) · Hand-brushed antique tone",
    weightGrams: "38.2 g (approx.)",
    dimensions: "40 cm – 44 cm adjustable chain clasp",
    stoneDetails: "Natural uncut & round brilliant diamonds (~1.65 ct total)",
    hallmarkNote: "Assay purity hallmark on clasp tab; bespoke fitting and sizing upon enquiry",
    careNote: "Lay flat after wearing so articulated links keep their natural curve.",
    model3d: "necklace",
    spinViews: [
      { label: "Front 0°", angleDeg: 0, scale: 1, brightness: 1.0 },
      { label: "Three-Quarter 45°", angleDeg: 45, scale: 1.04, brightness: 1.08 },
      { label: "Link Profile 90°", angleDeg: 90, scale: 0.98, brightness: 0.98 },
      { label: "Clasp Detail 180°", angleDeg: 180, scale: 1.0, brightness: 0.94 },
      { label: "Side Curve 270°", angleDeg: 270, scale: 0.98, brightness: 1.05 },
      { label: "Three-Quarter 315°", angleDeg: 315, scale: 1.04, brightness: 1.07 },
    ],
  },
  {
    id: "tarang-jhumkas",
    slug: "tarang-bell-jhumkas",
    name: "Tarang Bell Jhumkas",
    moment: "Celebration",
    sceneNumber: "03",
    sceneCopy: "Let it move with you.",
    category: "bridal-gold",
    categoryLabel: "Heritage Jhumkas",
    priceUsd: 2150,
    summary:
      "Carved 22k gold domes fringed with articulated gold bead drops that chime softly when you turn.",
    storyNote:
      "Hollow-formed for balance so the bell dances freely with laughter while remaining remarkably easy to wear.",
    productImage: "/images/product-jhumkas.jpg",
    modelImage: "/images/scene-3-celebration.jpg",
    imageAlt:
      "Tarang Bell Jhumkas in carved 22k antique gold with tiny diamonds on dark matte stone",
    modelImageAlt:
      "Editorial mood scene of an adult woman laughing and turning while wearing gold jhumkas and bangles",
    editorialIsAi: true,
    metalPurity: "22K Yellow Gold (916) · Hand-engraved finish",
    weightGrams: "18.6 g (pair, approx.)",
    dimensions: "52 mm length × 22 mm bell diameter",
    stoneDetails: "Accent natural diamonds (~0.30 ct total) & 22k gold bead fringe",
    hallmarkNote: "Assay purity hallmark inside the upper stud gallery",
    careNote: "Slip into separate soft pouches to protect the hand-finished bell fringe.",
    model3d: "jhumkas",
    spinViews: [
      { label: "Front 0°", angleDeg: 0, scale: 1, brightness: 1.0 },
      { label: "Three-Quarter 45°", angleDeg: 45, scale: 1.03, brightness: 1.07 },
      { label: "Dome Profile 90°", angleDeg: 90, scale: 0.99, brightness: 1.0 },
      { label: "Back Gallery 180°", angleDeg: 180, scale: 0.97, brightness: 0.92 },
      { label: "Side Turn 270°", angleDeg: 270, scale: 0.99, brightness: 1.04 },
      { label: "Three-Quarter 315°", angleDeg: 315, scale: 1.03, brightness: 1.08 },
    ],
  },
  {
    id: "mira-bangles",
    slug: "mira-sculpted-bangles",
    name: "Mira Sculpted Bangles",
    moment: "Celebration",
    sceneNumber: "03",
    sceneCopy: "Let it move with you.",
    category: "daily-wear",
    categoryLabel: "Gold & Diamond Bangles",
    priceUsd: 2690,
    summary:
      "A matched pair of softly domed 22k gold bangles punctuated with fine pavé-set diamond bands.",
    storyNote:
      "Equally calm worn solo with morning linen or stacked in movement for family evenings.",
    productImage: "/images/product-bangles.jpg",
    modelImage: "/images/scene-3-celebration.jpg",
    imageAlt:
      "Pair of Mira Sculpted Bangles in 22k antique gold with pavé diamond bands on black slate",
    modelImageAlt:
      "Editorial mood scene showing sculpted gold bangles stacked on the wrist in warm celebration light",
    editorialIsAi: true,
    metalPurity: "22K Yellow Gold (916) · Satin inner comfort fit",
    weightGrams: "28.4 g (pair, approx.)",
    dimensions: "Available in sizes 2.2, 2.4, 2.6, 2.8 (6 mm band width)",
    stoneDetails: "Fine pavé natural diamonds (~0.75 ct total across pair)",
    hallmarkNote: "Assay purity mark stamped inside both hoops; exact wrist sizing on enquiry",
    careNote: "Fasten box-clasp softly until flush. Avoid wearing during heavy manual work.",
    model3d: "bangles",
    spinViews: [
      { label: "Front 0°", angleDeg: 0, scale: 1, brightness: 1.0 },
      { label: "Three-Quarter 45°", angleDeg: 45, scale: 1.03, brightness: 1.06 },
      { label: "Edge Profile 90°", angleDeg: 90, scale: 0.96, brightness: 0.98 },
      { label: "Inner Stamp 180°", angleDeg: 180, scale: 0.98, brightness: 0.93 },
      { label: "Side Curve 270°", angleDeg: 270, scale: 0.97, brightness: 1.03 },
      { label: "Three-Quarter 315°", angleDeg: 315, scale: 1.03, brightness: 1.07 },
    ],
  },
  {
    id: "satya-solitaire",
    slug: "satya-solitaire-ring",
    name: "Satya Solitaire Ring",
    moment: "Quiet",
    sceneNumber: "04",
    sceneCopy: "A promise you can see.",
    category: "diamond",
    categoryLabel: "Diamond Solitaire Ring",
    priceUsd: 3420,
    summary:
      "An elongated oval solitaire diamond lifted on a slender 18k yellow gold cathedral gallery.",
    storyNote:
      "Zero excess ornament—only four tapered prongs and clear light moving through the stone.",
    productImage: "/images/product-ring.jpg",
    modelImage: "/images/scene-4-ring.jpg",
    imageAlt:
      "Satya Solitaire Ring with an oval diamond on an 18k yellow gold cathedral band against charcoal velvet",
    modelImageAlt:
      "Editorial mood scene of a woman's hand resting softly over her heart wearing a gold oval solitaire ring",
    editorialIsAi: true,
    metalPurity: "18K Yellow Gold (750) · High-polish cathedral band",
    weightGrams: "3.9 g (size 6 US, approx.)",
    dimensions: "1.8 mm tapered band · US sizes 4 – 10",
    stoneDetails: "Oval brilliant natural diamond (approx. 1.05 ct; detailed grading shared on enquiry)",
    hallmarkNote: "Assay purity hallmark inside shank; independent lab report provided per individual stone",
    careNote: "Warm soapy water and a soft brush restore brilliance between professional cleanings.",
    model3d: "ring",
    spinViews: [
      { label: "Front 0°", angleDeg: 0, scale: 1, brightness: 1.0 },
      { label: "Gallery 45°", angleDeg: 45, scale: 1.05, brightness: 1.08 },
      { label: "Profile 90°", angleDeg: 90, scale: 1.02, brightness: 1.02 },
      { label: "Under-Bezel 180°", angleDeg: 180, scale: 0.99, brightness: 0.95 },
      { label: "Side Prongs 270°", angleDeg: 270, scale: 1.02, brightness: 1.05 },
      { label: "Top Macro 315°", angleDeg: 315, scale: 1.06, brightness: 1.1 },
    ],
  },
];

export const STORY_SCENES = [
  {
    id: "scene-1",
    index: "01",
    moment: "Morning Light",
    piece: "Earrings",
    copy: "Some things are felt before they are worn.",
    productSlug: "noor-drop-earrings",
  },
  {
    id: "scene-2",
    index: "02",
    moment: "Memory",
    piece: "Necklace",
    copy: "Given once. Kept always.",
    productSlug: "viraaj-heirloom-necklace",
  },
  {
    id: "scene-3",
    index: "03",
    moment: "Celebration",
    piece: "Jhumkas & Bangles",
    copy: "Let it move with you.",
    productSlug: "tarang-bell-jhumkas",
  },
  {
    id: "scene-4",
    index: "04",
    moment: "Quiet",
    piece: "Ring",
    copy: "A promise you can see.",
    productSlug: "satya-solitaire-ring",
  },
  {
    id: "scene-5",
    index: "05",
    moment: "Yours",
    piece: "Collection & Enquiry",
    copy: "Which moment is yours?",
    productSlug: "",
  },
] as const;

export function formatUsd(amount: number): string {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  }).format(amount);
}

export function getProductBySlug(slug: string): JewelleryProduct | undefined {
  return PRODUCTS.find((p) => p.slug === slug);
}
