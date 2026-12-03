export type FlavorId = 'yuzu-citrus' | 'wild-berry' | 'watermelon-salt' | 'pure-unflavored';

export interface FlavorItem {
  id: FlavorId;
  name: string;
  category: 'Citrus & Crisp' | 'Berry & Herbal' | 'Pure';
  kicker: string;
  tastingNote: string;
  keyIngredients: string;
  image?: string;
  accentHex: string;
  featuredInGrid: boolean;
}

export interface BundleTier {
  id: '1-pouch' | '2-pouches' | '3-pouches';
  pouches: number;
  servings: number;
  title: string;
  subtitle: string;
  oneTimePrice: number;
  compareAtPrice: number;
  tag?: string;
}

export interface IngredientDetail {
  id: string;
  name: string;
  dosage: string;
  source: string;
  role: string;
  summary: string;
}

export interface ShippingOption {
  id: string;
  label: string;
  baseFee: number;
  freeOver45: boolean;
  transit: string;
}

export interface CustomerReview {
  id: string;
  name: string;
  role: string;
  location: string;
  flavorUsed: string;
  before: string;
  outcome: string;
}

export const HERO_IMAGE = '/src/assets/images/hero_hydrapulse_sticks_1796317679155.jpg';
export const LIFESTYLE_IMAGE = '/src/assets/images/lifestyle_hydration_morning_1796317680844.jpg';
export const INGREDIENTS_IMAGE = '/src/assets/images/ingredients_mineral_flatlay_1796317681733.jpg';

export const FLAVORS: FlavorItem[] = [
  {
    id: 'yuzu-citrus',
    name: 'Yuzu Citrus & Sea Salt',
    category: 'Citrus & Crisp',
    kicker: 'Bright Japanese Yuzu',
    tastingNote: 'Crisp tart citrus balanced with clean mineral salinity and zero syrupy aftertaste.',
    keyIngredients: 'Organic yuzu extract, Meyer lemon, Atlantic sea salt',
    image: '/src/assets/images/flavor_yuzu_citrus_1796317678933.jpg',
    accentHex: '#C27D16',
    featuredInGrid: true,
  },
  {
    id: 'wild-berry',
    name: 'Wild Plum Berry',
    category: 'Berry & Herbal',
    kicker: 'Blackberry & Hibiscus',
    tastingNote: 'Smooth orchard berry depth rounded out by subtle tart hibiscus and clean trace minerals.',
    keyIngredients: 'Freeze-dried blackberry, raspberry juice, organic stevia leaf',
    image: '/src/assets/images/flavor_wild_berry_1796317679755.jpg',
    accentHex: '#6F2A4D',
    featuredInGrid: true,
  },
  {
    id: 'watermelon-salt',
    name: 'Watermelon Mint Salt',
    category: 'Citrus & Crisp',
    kicker: 'Cooling Garden Mint',
    tastingNote: 'Refreshing ripe watermelon lifted with cooling crushed mint for post-training recovery.',
    keyIngredients: 'Organic watermelon powder, spearmint extract, flaky sea salt',
    image: '/src/assets/images/flavor_watermelon_salt_1796317679483.jpg',
    accentHex: '#B84A39',
    featuredInGrid: true,
  },
  {
    id: 'pure-unflavored',
    name: 'Pure Unflavored Raw',
    category: 'Pure',
    kicker: 'Zero Flavoring · Fasting Safe',
    tastingNote: 'Clean unflavored mineral profile crafted for intermittent fasting, coffee, or smoothies.',
    keyIngredients: 'Unrefined Atlantic sea salt, potassium citrate, magnesium malate',
    accentHex: '#0B6B4F',
    featuredInGrid: false,
  },
];

export const BUNDLE_TIERS: BundleTier[] = [
  {
    id: '1-pouch',
    pouches: 1,
    servings: 30,
    title: '1 Pouch · 30 Sticks',
    subtitle: '30-day starter supply',
    oneTimePrice: 34,
    compareAtPrice: 39,
  },
  {
    id: '2-pouches',
    pouches: 2,
    servings: 60,
    title: '2 Pouches · 60 Sticks',
    subtitle: 'Free US & CA shipping unlocked',
    oneTimePrice: 62,
    compareAtPrice: 78,
    tag: 'Most Popular',
  },
  {
    id: '3-pouches',
    pouches: 3,
    servings: 90,
    title: '3 Pouches · 90 Sticks',
    subtitle: 'Lowest cost per stick ($0.77/stick on sub)',
    oneTimePrice: 87,
    compareAtPrice: 117,
    tag: 'Best Value',
  },
];

export const INGREDIENTS: IngredientDetail[] = [
  {
    id: 'sodium',
    name: 'Unrefined Atlantic Sea Salt',
    dosage: '1,000 mg Sodium',
    source: 'Solar-evaporated North Atlantic coastal brines',
    role: 'Primary fluid retention & nerve conduction',
    summary:
      'Delivers bioavailable sodium and chloride without microplastics or anti-caking agents, restoring plasma volume lost through sweat and morning dehydration.',
  },
  {
    id: 'potassium',
    name: 'Potassium Citrate',
    dosage: '200 mg Potassium',
    source: 'USP-grade fermented mineral chelate',
    role: 'Cellular osmotic balance & muscle function',
    summary:
      'Works in a targeted 5:1 ratio alongside sodium to prevent cramping, support steady muscle contraction, and keep intracellular fluid balanced.',
  },
  {
    id: 'magnesium',
    name: 'Magnesium Malate',
    dosage: '60 mg Magnesium',
    source: 'Chelated malic acid complex',
    role: 'ATP energy metabolism & calm focus',
    summary:
      'Chosen specifically over cheap magnesium oxide for superior gut absorption—supporting mitochondrial energy without digestive discomfort.',
  },
  {
    id: 'botanicals',
    name: 'Organic Citrus & Reb-A Stevia',
    dosage: '0 g Sugar · 5 kcal',
    source: 'Cold-pressed fruit oils & purified stevia leaf',
    role: 'Clean palatability without glycemic spikes',
    summary:
      'Zero cane sugar, zero maltodextrin, zero erythritol, and zero artificial dyes. Safe for ketogenic, fasting, and low-glycemic daily routines.',
  },
];

export const COMPARISON_ROWS = [
  {
    metric: 'Sodium per serving',
    hydraPulse: '1,000 mg (Sea Salt)',
    sportsDrink: '160–270 mg',
    plainWater: '0 mg',
  },
  {
    metric: 'Added sugar',
    hydraPulse: '0 g',
    sportsDrink: '21–34 g refined sugar',
    plainWater: '0 g',
  },
  {
    metric: 'Magnesium form',
    hydraPulse: '60 mg Magnesium Malate',
    sportsDrink: 'None or <5 mg Oxide',
    plainWater: 'Trace only',
  },
  {
    metric: 'Artificial dyes & fillers',
    hydraPulse: 'None (100% clean label)',
    sportsDrink: 'Red 40 / Blue 1 / Dextrose',
    plainWater: 'None',
  },
  {
    metric: 'Cost per 16 oz serving',
    hydraPulse: 'From $0.77 / stick',
    sportsDrink: '$2.49–$3.50 / bottle',
    plainWater: 'Low, lacks electrolytes',
  },
];

export const SHIPPING_OPTIONS: ShippingOption[] = [
  {
    id: 'us-express',
    label: 'United States (USPS / UPS Ground)',
    baseFee: 4.95,
    freeOver45: true,
    transit: '2–4 business days from Texas & New Jersey hubs',
  },
  {
    id: 'ca-standard',
    label: 'Canada (Tracked Express Post)',
    baseFee: 6.0,
    freeOver45: true,
    transit: '3–5 business days from Toronto & Vancouver hubs',
  },
  {
    id: 'intl-express',
    label: 'Worldwide Tracked Express',
    baseFee: 14.0,
    freeOver45: false,
    transit: '5–9 business days with customs pre-clearance',
  },
];

export const CUSTOMER_REVIEWS: CustomerReview[] = [
  {
    id: 'rev-1',
    name: 'Claire Henderson',
    role: 'Marathon Runner & Physical Therapist',
    location: 'Austin, TX',
    flavorUsed: 'Yuzu Citrus & Sea Salt',
    before: 'Used to finish 14-mile summer runs with headaches and midday brain fog from sugary sports mixes.',
    outcome: 'One stick at 6:30 AM and one post-run keeps my energy steady through afternoon clinic hours with zero bloating.',
  },
  {
    id: 'rev-2',
    name: 'Marcus Tremblay',
    role: 'Operations Director',
    location: 'Toronto, ON',
    flavorUsed: 'Watermelon Mint Salt',
    before: 'Relied on three double espressos on flight days between Toronto and Chicago, crashing hard by 3 PM.',
    outcome: 'Swapped the second coffee for HydraPulse in cold water—noticeably sharper focus on travel days and consistent sleep.',
  },
  {
    id: 'rev-3',
    name: 'Hannah Alvarez',
    role: 'Hot Pilates Instructor',
    location: 'Vancouver, BC',
    flavorUsed: 'Wild Plum Berry',
    before: 'Struggled to find an electrolyte packet without sucralose or chalky stevia aftertaste.',
    outcome: 'Wild Plum Berry tastes crisp in 20 oz of ice water, and the 2-pouch 30-day subscription always arrives right on schedule.',
  },
];
