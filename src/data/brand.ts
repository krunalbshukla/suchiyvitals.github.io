export type ProductCategoryId =
  | 'food-products'
  | 'pet-nutrition'
  | 'health-supplements'
  | 'consumer-products';

export type AudienceSegmentId = 'b2c' | 'b2b' | 'institutional';

export interface ProductCategory {
  id: ProductCategoryId;
  indexLabel: string;
  title: string;
  shortLabel: string;
  tag: string;
  stage: string;
  summary: string;
  image: string;
  imageAlt: string;
  formulationPhilosophy: string;
  neverIncluded: string[];
  formats: string[];
  audienceNote: string;
}

export interface BrandPillar {
  number: string;
  title: string;
  description: string;
}

export interface CostSlice {
  label: string;
  percent: number;
  note: string;
}

export interface TransparencyExample {
  id: ProductCategoryId;
  label: string;
  packTitle: string;
  formatLine: string;
  sampleInputs: { name: string; role: string }[];
  verificationStandard: string;
  costBreakdown: CostSlice[];
}

export interface AudienceSegment {
  id: AudienceSegmentId;
  shortLabel: string;
  title: string;
  subtitle: string;
  description: string;
  highlights: string[];
  ctaLabel: string;
  inquiryMode: 'waitlist' | 'b2b';
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export const BRAND_INFO = {
  shortName: 'Suchiy Vitals',
  legalName: 'Suchiy Vitals Private Limited',
  slogan: 'Live Well. Simply.',
  domain: 'suchiyvitals.com',
  email: 'shukla@suchiyvitals.com',
  heroImage: '/src/assets/images/hero_unlabelled_atelier_1798600101051.jpg',
  heroImageAlt:
    'Unlabelled amber glass apothecary vessels, plain linen pouches, whole grains in a stoneware bowl, and eucalyptus branches on travertine against a deep forest green wall',
  interludeImage: '/src/assets/images/editorial_interlude_ingredients_1798600101940.jpg',
  interludeImageAlt:
    'Overhead still life of whole turmeric root, green cardamom pods, raw almonds, heirloom millet grains, rosemary, chamomile, and an aged brass spoon on dark slate',
} as const;

export const PRODUCT_CATEGORIES: ProductCategory[] = [
  {
    id: 'food-products',
    indexLabel: '01',
    title: 'Food Products',
    shortLabel: 'Food',
    tag: 'Clean Label',
    stage: 'In Formulation',
    summary:
      'Wholesome kitchen staples sourced for purity and cleaned without bleaching agents, anti-caking synthetics, or flavour enhancers.',
    image: '/src/assets/images/category_food_products_1797338713834.jpg',
    imageAlt:
      'Stoneware bowls of golden turmeric root, heirloom millet grains, raw almonds, and whole spices on limestone',
    formulationPhilosophy:
      'Minimally processed kitchen essentials sourced from vetted grower partners and packed to preserve natural aroma, texture, and micronutrient density.',
    neverIncluded: [
      'Refined bleached sugars or hidden syrups',
      'Synthetic preservatives, TBHQ, or artificial colourants',
      'Undisclosed palm oil derivatives or taste-masking fillers',
    ],
    formats: ['Household Retail Packs', 'Bulk Pantry Pouches', 'B2B Culinary Supply'],
    audienceNote: 'First-batch tasting and clean-label validation underway.',
  },
  {
    id: 'pet-nutrition',
    indexLabel: '02',
    title: 'Pet Nutrition',
    shortLabel: 'Pet Nutrition',
    tag: 'Science-Backed',
    stage: 'In Formulation',
    summary:
      'Species-appropriate nutrition prioritising long-term vitality — bioavailable protein and balanced micronutrients without bulk fillers.',
    image: '/src/assets/images/category_pet_nutrition_1797338713314.jpg',
    imageAlt:
      'A calm golden retriever beside a crafted ceramic bowl of natural whole-ingredient pet kibble and fresh herbs in morning light',
    formulationPhilosophy:
      'Formulated alongside veterinary nutritionists so every serving supports healthy digestion, steady energy, and coat condition using plain, recognisable inputs.',
    neverIncluded: [
      'Rendered meat by-products or ambiguous meal blends',
      'Ethoxyquin, BHA, BHT, or artificial palatability sprays',
      'Excessive corn, soy, or wheat gluten bulk fillers',
    ],
    formats: ['Daily Complete Nutrition', 'Targeted Functional Treats', 'Clinic & Breeder Packs'],
    audienceNote: 'Digestibility review and nutrient profiling currently active.',
  },
  {
    id: 'health-supplements',
    indexLabel: '03',
    title: 'Health Supplements',
    shortLabel: 'Supplements',
    tag: 'Wellness Focus',
    stage: 'In Formulation',
    summary:
      'Evidence-led daily supplements built for clear bioavailability — transparently dosed, batch tested, and honestly priced.',
    image: '/src/assets/images/category_health_supplements_1797338713962.jpg',
    imageAlt:
      'Frosted amber glass supplement bottles on dark green marble under soft botanical shadows',
    formulationPhilosophy:
      'Standardised botanical extracts and essential micronutrients at clinically meaningful dosages — zero proprietary blends obscuring exact quantities.',
    neverIncluded: [
      'Proprietary blends that hide individual ingredient doses',
      'Titanium dioxide coatings or excessive flow agents',
      'Unverified therapeutic claims or inflated markups',
    ],
    formats: ['Amber Glass Apothecary Jars', 'Refill Pouches', 'Practitioner & Retail Supply'],
    audienceNote: 'Batch COA disclosure format and stability testing protocols set.',
  },
  {
    id: 'consumer-products',
    indexLabel: '04',
    title: 'Consumer Products',
    shortLabel: 'Everyday Goods',
    tag: 'Expanding Range',
    stage: 'In Formulation',
    summary:
      'Refill-first household and personal essentials replacing harsh petrochemical formulas and single-use plastics with calm utility.',
    image: '/src/assets/images/category_consumer_unlabelled_1798600100108.jpg',
    imageAlt:
      'Unlabelled matte ceramic pump dispensers with brass nozzles, frosted amber glass spray bottle, and folded organic cotton cloths on travertine',
    formulationPhilosophy:
      'Designed around durable vessels, concentrated biodegradable refills, and gentle everyday chemistry that performs without synthetic perfume fog.',
    neverIncluded: [
      'Parabens, phthalates, or synthetic fragrance allergens',
      'SLS or harsh chlorine-releasing bleaches',
      'Over-packaged disposable formats built for landfill',
    ],
    formats: ['Refillable Vessel Kits', 'Concentrate Refills', 'Hospitality & Bulk Packs'],
    audienceNote: 'Vessel durability and biodegradable surfactant testing in progress.',
  },
];

export const BRAND_PILLARS: BrandPillar[] = [
  {
    number: '01',
    title: 'Pure Formulations',
    description:
      'Safe, traceable, purposeful inputs. Every active ingredient and excipient appears plainly on the label — never hidden behind proprietary blends or filler marketing.',
  },
  {
    number: '02',
    title: 'Priced With Integrity',
    description:
      'Pricing reflects genuine material quality, independent testing, and fair operating margins — never inflated lifestyle markups or forced subscription traps.',
  },
  {
    number: '03',
    title: 'Low-Waste Sourcing',
    description:
      'Responsible growers, durable glass and ceramic vessels, and refill-first formats designed for households, animals, and long-term environmental care.',
  },
  {
    number: '04',
    title: 'One Standard for All',
    description:
      'Families ordering a single pack and retail or institutional partners placing bulk orders receive identical ingredient transparency and batch accountability.',
  },
];

export const TRANSPARENCY_EXAMPLES: TransparencyExample[] = [
  {
    id: 'food-products',
    label: 'Food',
    packTitle: 'Sample Clean-Label Pantry Spec',
    formatLine: 'Whole-Ingredient Kitchen Staple · Unbleached · Single-Origin Target',
    sampleInputs: [
      { name: 'Primary Whole Crop', role: 'Unpolished, minimally heat-processed base' },
      { name: 'Natural Preservation', role: 'Moisture control & barrier pouching — zero TBHQ' },
      { name: 'Traceability Code', role: 'Batch harvest lot linked to supplier audit' },
    ],
    verificationStandard: 'Microbial screen & heavy-metal check prior to batch release',
    costBreakdown: [
      { label: 'Raw Ingredients & Cleaning', percent: 46, note: 'Direct farm-gate & grading' },
      { label: 'Testing & Quality Checks', percent: 11, note: 'Per-batch lab validation' },
      { label: 'Protective Packaging', percent: 16, note: 'Food-grade low-waste pack' },
      { label: 'Logistics & Operations', percent: 15, note: 'Storage & fulfilment' },
      { label: 'Fair Brand Margin', percent: 12, note: 'Sustains R&D without hype markup' },
    ],
  },
  {
    id: 'pet-nutrition',
    label: 'Pet Nutrition',
    packTitle: 'Sample Balanced Nutrition Spec',
    formatLine: 'Daily Complete Formula · Full Amino Profile · Filler-Free',
    sampleInputs: [
      { name: 'Named Protein Source', role: 'Single clearly labelled bioavailable protein' },
      { name: 'Digestive Prebiotics', role: 'Gentle fibre blend for gut resilience' },
      { name: 'Essential Fatty Acids', role: 'Balanced omega ratio for skin and coat' },
    ],
    verificationStandard: 'Nutrient adequacy profiling & oxidative stability testing',
    costBreakdown: [
      { label: 'Quality Proteins & Oils', percent: 48, note: 'Zero rendered meal fillers' },
      { label: 'Testing & Vet Review', percent: 12, note: 'Safety & nutrient profiling' },
      { label: 'Airtight Recyclable Pack', percent: 14, note: 'Locks freshness naturally' },
      { label: 'Logistics & Operations', percent: 14, note: 'Cold-chain / dry care' },
      { label: 'Fair Brand Margin', percent: 12, note: 'Honest recurring pricing' },
    ],
  },
  {
    id: 'health-supplements',
    label: 'Supplements',
    packTitle: 'Sample Disclosed Supplement Spec',
    formatLine: 'Standardised Actives · Exact Milligram Dosing · Amber Glass',
    sampleInputs: [
      { name: 'Standardised Active Extract', role: 'Exact potency percentage printed up front' },
      { name: 'Minimal Clean Excipient', role: 'Only what capsule integrity strictly requires' },
      { name: 'UV-Shielding Vessel', role: 'Reusable amber glass protects stability' },
    ],
    verificationStandard: 'Independent Certificate of Analysis (COA) planned per lot',
    costBreakdown: [
      { label: 'Standardised Actives', percent: 42, note: 'Clinically meaningful dosage' },
      { label: 'Independent Lab COAs', percent: 15, note: 'Potency, purity & metals' },
      { label: 'Amber Glass Packaging', percent: 17, note: 'Refill-compatible vessel' },
      { label: 'Logistics & Operations', percent: 14, note: 'Climate-controlled storage' },
      { label: 'Fair Brand Margin', percent: 12, note: 'No influencer-tax pricing' },
    ],
  },
  {
    id: 'consumer-products',
    label: 'Everyday Goods',
    packTitle: 'Sample Refillable Home Spec',
    formatLine: 'Concentrate System · Biodegradable Surfactants · Unscented Options',
    sampleInputs: [
      { name: 'Plant-Derived Surfactants', role: 'Effective cleaning without SLS harshness' },
      { name: 'Mild Food-Grade Stabiliser', role: 'Maintains shelf clarity without parabens' },
      { name: 'Reusable Primary Vessel', role: 'Ceramic or thick glass built for years' },
    ],
    verificationStandard: 'Biodegradability & skin-irritation safety review before release',
    costBreakdown: [
      { label: 'Gentle Active Chemistry', percent: 38, note: 'Concentrated biodegradable base' },
      { label: 'Safety & Stability Testing', percent: 10, note: 'Performance & dermatological checks' },
      { label: 'Refill-First Hardware', percent: 23, note: 'Durable ceramic, brass & glass' },
      { label: 'Logistics & Operations', percent: 17, note: 'Plastic-free protective transit' },
      { label: 'Fair Brand Margin', percent: 12, note: 'Lower cost per refill over time' },
    ],
  },
];

export const AUDIENCE_SEGMENTS: AudienceSegment[] = [
  {
    id: 'b2c',
    shortLabel: 'Consumers (B2C)',
    title: 'Individual Consumers (B2C)',
    subtitle: 'Direct to everyday households',
    description:
      'For families and pet parents who read every ingredient panel and refuse to trade long-term wellbeing for convenience or glossy marketing claims.',
    highlights: [
      'Early access updates before public first-batch release',
      'Plain-language ingredient origin & batch quality disclosures on every pack',
      'Fair everyday pricing without forced subscription lock-ins',
    ],
    ctaLabel: 'Join Consumer Waitlist',
    inquiryMode: 'waitlist',
  },
  {
    id: 'b2b',
    shortLabel: 'Retail & Wholesale',
    title: 'Retailers & Distributors (B2B)',
    subtitle: 'Curated stores, pharmacies & regional partners',
    description:
      'We partner with grocers, pet boutiques, wellness pharmacies, and distributors looking for honest, clean-label inventory backed by dependable replenishment.',
    highlights: [
      'Straightforward wholesale rate cards with sustainable retail margins',
      'Quiet, shelf-ready packaging paired with clear product education sheets',
      'Direct commercial onboarding and first-batch sample kit coordination',
    ],
    ctaLabel: 'Explore Retail Partnership',
    inquiryMode: 'b2b',
  },
  {
    id: 'institutional',
    shortLabel: 'Institutional',
    title: 'Corporate & Institutional Buyers',
    subtitle: 'Workplaces, clinics & hospitality spaces',
    description:
      'Tailored bulk supply programmes for offices, veterinary practices, wellness centres, and hospitality venues standardising on clean everyday goods.',
    highlights: [
      'Consistent lot-to-lot quality with consolidated commercial invoicing',
      'Refillable dispensers and concentrate formats that reduce ongoing waste',
      'Flexible quarterly replenishment tailored to real consumption',
    ],
    ctaLabel: 'Request Institutional Supply',
    inquiryMode: 'b2b',
  },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'launch-timeline',
    question: 'When will the first Suchiy Vitals products be available?',
    answer:
      'All four categories are currently in active formulation, supplier vetting, and quality testing. Rather than rushing partial formulas to market, we release each line only once its ingredient sourcing and batch verification pass review. Waitlist members receive advance notice before public retail availability.',
  },
  {
    id: 'honest-pricing',
    question: 'How do you keep prices honest without cutting ingredient quality?',
    answer:
      'We avoid inflated lifestyle markups, bloated packaging theatre, and heavy middleman layers. Every pack price is structured around raw material quality, independent batch testing, durable low-waste packaging, and a transparent, sustainable operating margin.',
  },
  {
    id: 'batch-transparency',
    question: 'Will lab reports and full ingredient disclosures be published?',
    answer:
      'Yes. We never hide active dosages behind proprietary blends. Every release is planned to list complete functional ingredients and excipients plainly, accompanied by lot-linked quality verification summaries so you know exactly what you are bringing home.',
  },
  {
    id: 'b2b-samples',
    question: 'Can retailers and distributors request sample kits or wholesale terms?',
    answer:
      'Yes. Select "B2B & Bulk Inquiry" in the contact section below to register your store or organization. You can also view or print our B2B Partnership Brief directly from the "Who We Serve" section while preparing your inquiry.',
  },
  {
    id: 'privacy-spam',
    question: 'What happens when I submit my email on this site?',
    answer:
      'We never sell or share contact details. Because this site is built to be fast and lightweight, submitting the form records your request and provides an immediate pre-filled email draft directly to shukla@suchiyvitals.com so our team receives every detail cleanly.',
  },
];
