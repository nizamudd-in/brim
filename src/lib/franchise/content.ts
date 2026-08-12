/**
 * Centralized content for the Franchise page's rebuilt sections.
 *
 * Every string here is either (a) copy the client dictated verbatim while
 * commissioning this rebuild, (b) copy already live and approved elsewhere
 * on the BRIM site (Menu product descriptions, the existing Why-BRIM/
 * Requirements copy), or (c) the literal placeholder "Data to be confirmed"
 * for anything numeric/factual that was never supplied (fees, investment
 * totals, territory counts, timelines, statistics). Nothing here is
 * invented marketing copy or a fabricated figure — see FranchisePage's
 * final report for the section-by-section sourcing.
 */

import { BRIM_LOCATIONS } from "@/data/locations";

export const UNCONFIRMED = "Data to be confirmed";

export type BusinessPillarIcon = "brand" | "location" | "store-design" | "operations" | "training" | "sales";

export interface BusinessPillar {
  id: string;
  label: string;
  description: string;
  icon: BusinessPillarIcon;
  side: "left" | "right";
}

export const BUSINESS_PILLARS: BusinessPillar[] = [
  {
    id: "brand",
    label: "Brand",
    description: "A strong, memorable brand built around quality, consistency and trust.",
    icon: "brand",
    side: "left",
  },
  {
    id: "location",
    label: "Location",
    description: "Prime locations with high footfall and strong visibility to drive consistent traffic.",
    icon: "location",
    side: "left",
  },
  {
    id: "store-design",
    label: "Store Design",
    description: "Signature store design that creates a premium experience and drives customer loyalty.",
    icon: "store-design",
    side: "right",
  },
  {
    id: "operations",
    label: "Operations",
    description: "Proven systems and streamlined operations for maximum efficiency and consistency.",
    icon: "operations",
    side: "right",
  },
  {
    id: "training",
    label: "Training",
    description: "Comprehensive training programs for you and your team to ensure success.",
    icon: "training",
    side: "left",
  },
  {
    id: "sales",
    label: "Sales",
    description: "Marketing, digital and in-store strategies that drive sales and maximize revenue.",
    icon: "sales",
    side: "right",
  },
];

export interface WhyBrimPanel {
  number: string;
  tag: string;
  title: string;
  copy: string;
  image: string;
  imageAlt: string;
}

export const WHY_BRIM_PANELS: WhyBrimPanel[] = [
  {
    number: "01",
    tag: "Product",
    title: "Premium Brand",
    copy: "A flame-charred, double-stacked smash burger built on an editorial, premium identity — not a generic takeaway.",
    image: "/images/franchise/product-01.jpg",
    imageAlt: "The BRIM wordmark surrounded by fries, tots and dips being served from branded packaging",
  },
  {
    number: "02",
    tag: "Brand",
    title: "100% Halal",
    copy: "Every BRIM location is fully halal certified, hand-slaughtered, with no alcohol on site or in any product.",
    image: "/images/franchise/brim-storefront-night.jpg",
    imageAlt: "A BRIM storefront lit at night",
  },
  {
    number: "03",
    tag: "Business Model",
    title: "Proven Operations",
    copy: "A tested playbook covering kitchen flow, service standards and the day-to-day running of a BRIM store.",
    image: "/images/franchise/product-02.jpg",
    imageAlt: "“We smash it right.” — a BRIM team member smashing a patty on the flat-top griddle",
  },
  {
    number: "04",
    tag: "Support",
    title: "Training & Support",
    copy: "Hands-on training for you and your team, from opening week through ongoing operation.",
    image: "/images/franchise/product-03.jpg",
    imageAlt: "A BRIM team member leading a workplace safety and training session with staff",
  },
];

export interface DashboardMetric {
  label: string;
  value: string;
}

// No franchise-fee/investment/format/timeline figures have been supplied —
// every value here is intentionally the confirmed-unconfirmed placeholder
// rather than a guess. Replace individual values only once BRIM supplies
// them; do not remove the placeholder pattern.
export const OPPORTUNITY_METRICS: DashboardMetric[] = [
  { label: "Franchise Fee", value: UNCONFIRMED },
  { label: "Total Investment", value: UNCONFIRMED },
  { label: "Store Format", value: UNCONFIRMED },
  { label: "Space Required", value: UNCONFIRMED },
  { label: "Territory", value: UNCONFIRMED },
  { label: "Opening Timeline", value: UNCONFIRMED },
];

export interface InvestmentStage {
  step: string;
  label: string;
}

export const INVESTMENT_STAGES: InvestmentStage[] = [
  { step: "01", label: "Franchise Fee" },
  { step: "02", label: "Location" },
  { step: "03", label: "Design & Fit-Out" },
  { step: "04", label: "Equipment" },
  { step: "05", label: "Training" },
  { step: "06", label: "Opening Support" },
];

// Purely descriptive — lists what the breakdown below actually covers,
// with no subjective/performance claims ("high-performing", "profitable",
// etc.) that aren't backed by approved franchise-pack wording.
export const INVESTMENT_INTRO =
  "Every pound you invest in BRIM covers store format, design and fit-out, equipment, licensing and launch costs — set out in full in the breakdown below.";

export const FRANCHISE_FEE = UNCONFIRMED;

export interface SupportItem {
  id: string;
  title: string;
  description: string;
}

// Reused by both the "Ongoing Support" info card and the "Whilst We
// Build" hub below it — same 5 categories, same approved wording (matches
// FAQ_ITEMS' "What support does BRIM provide?" answer), not duplicated
// data.
export const SUPPORT_ITEMS: SupportItem[] = [
  { id: "location", title: "Store Location", description: "Guidance on finding and securing your store location." },
  { id: "design", title: "Design & Fitting", description: "Design and fit-out support for your store." },
  { id: "training", title: "Training", description: "Hands-on training for you and your team." },
  { id: "sales", title: "Sales Support", description: "Sales and marketing support." },
  { id: "ongoing", title: "Ongoing Support", description: "Ongoing operational support after you open." },
];

export const BUILD_SUPPORT_INTRO =
  "From planning to opening and beyond, BRIM provides guidance and support at every stage.";

export interface JourneyStage {
  step: string;
  title: string;
  copy: string;
}

export const JOURNEY_STAGES: JourneyStage[] = [
  {
    step: "01",
    title: "Interest",
    copy: "Prospective franchisees express interest through BRIM's designated channels.",
  },
  {
    step: "02",
    title: "Informal Chat",
    copy: "A member of the BRIM franchise team contacts the prospect for an informal chat.",
  },
  {
    step: "03",
    title: "Application & Checks",
    copy: "The application is assessed, including background checks.",
  },
  {
    step: "04",
    title: "Directors' Meeting",
    copy: "Successful applicants progress to a meeting with BRIM's directors at headquarters.",
  },
  {
    step: "05",
    title: "Contract Exchange",
    copy: "Following full approval, contracts are exchanged.",
  },
  {
    step: "06",
    title: "BRIM Journey Begins",
    copy: "Contract exchange marks the beginning of the franchisee's journey as part of the BRIM Burger family.",
  },
];

// Presented strictly as "shown in BRIM's supplied material", never as
// "available territories". Your Territory (further down the page) remains
// the only place a prospective franchisee expresses interest in a location.
//
// Derived from BRIM_LOCATIONS (src/data/locations.ts), the single source of
// truth merged from the supplied store-list CSVs — not hardcoded here.
// `status` isn't part of that source data; every one of the 21 confirmed
// locations is marked "open" rather than guessing at a coming-soon state
// that wasn't supplied. The accompanying map artwork (LocationsMap's
// mapImage) is illustrative country art, not a pin-accurate diagram of
// these specific branches.
export interface LocationEntry {
  name: string;
  status: "open" | "coming-soon";
}

export const UK_LOCATIONS: LocationEntry[] = BRIM_LOCATIONS.filter((loc) => loc.country === "UK").map((loc) => ({
  name: loc.name,
  status: "open",
}));

export const GLOBAL_LOCATIONS: LocationEntry[] = BRIM_LOCATIONS.filter((loc) => loc.country === "Pakistan").map(
  (loc) => ({
    name: loc.name,
    status: "open",
  })
);

export interface PartnerStat {
  label: string;
  value: string;
}

// Brand history is drawn from BRIM's supplied company summary and
// corroborated by early press coverage. No single authoritative "current
// locations" figure is published anywhere and the count is actively
// changing, so that one stays unconfirmed rather than being derived from
// the location list length (which mixes open and coming-soon entries).
export const PARTNER_STATS: PartnerStat[] = [
  { label: "Current Locations", value: UNCONFIRMED },
  { label: "Brand History", value: "Est. May 2021" },
  { label: "Franchise Partners", value: UNCONFIRMED },
];

export const FAQ_ITEMS: { q: string; a: string }[] = [
  {
    q: "What is the BRIM franchise process?",
    a: "It starts with an initial enquiry, followed by an informal chat with the BRIM franchise team, application and background checks, a directors' meeting, and contract exchange — see the Franchise Journey above for the full sequence.",
  },
  {
    q: "What support does BRIM provide?",
    a: "Guidance on store location, design and fit-out, hands-on training for you and your team, sales and marketing support, and ongoing operational support after you open.",
  },
  {
    q: "What territories are available?",
    a: `${UNCONFIRMED}. Tell us where you'd like to bring BRIM and the team will confirm availability directly.`,
  },
  {
    q: "How many units can I develop?",
    a: "Most franchisees start with one store to prove the model, then expand into a multi-store territory. Let us know your ambitions on your application.",
  },
  {
    q: "What investment is required?",
    a: `${UNCONFIRMED}. Full costs are shared after an initial conversation about your goals and location.`,
  },
  {
    q: "What does the investment include?",
    a: "Franchise fee, store setup, equipment, training, marketing and opening support — the exact breakdown is confirmed on your discovery call.",
  },
  {
    q: "How do I apply?",
    a: "Submit your details through the application below. A member of the BRIM franchise team will be in touch to begin the conversation.",
  },
  {
    q: "How long does the process take?",
    a: `${UNCONFIRMED}. Timelines vary by site and location — the team will share a plan once they understand your project.`,
  },
  {
    q: "What happens after I submit my enquiry?",
    a: "Our franchise team reviews your enquiry and reaches out to arrange an informal chat as the first step of the journey.",
  },
];

// ---------------------------------------------------------------------
// Store Formats & Estimated Cost — sourced from BRIM's real 2026
// franchise-pack cost-breakdown pages (public/images/franchise/
// cost-breakdown/*.jpg are the original source pages, viewable in-page).
// Each category amount below is read directly off that format's source
// page and sums exactly to the format's stated total (verified for all
// four formats) — these are not derived from the donut's percentage
// labels, which round more coarsely.
// ---------------------------------------------------------------------

export interface CostCategory {
  label: string;
  amount: number;
}

export interface StoreFormat {
  id: string;
  name: string;
  size: string;
  estimatedCost: string;
  sourceAsset: string;
  image: string;
  imageAlt: string;
  breakdown: CostCategory[];
}

export const STORE_FORMATS: StoreFormat[] = [
  {
    id: "grab-and-go",
    name: "Grab & Go",
    size: "600–650 sq.ft",
    estimatedCost: "£165,000",
    sourceAsset: "/images/franchise/cost-breakdown/grab-and-go.jpg",
    image: "/images/franchise/store-formats/grab-and-go.png",
    imageAlt: "The BRIM Grab & Go store format — a compact kiosk storefront",
    breakdown: [
      { label: "Fit-Out", amount: 78700 },
      { label: "Equipment", amount: 40000 },
      { label: "Licence Fee", amount: 18000 },
      { label: "Agent / Legal", amount: 6000 },
      { label: "CAPEX", amount: 11000 },
      { label: "Launch Budget", amount: 5000 },
      { label: "Signage", amount: 2500 },
      { label: "POS", amount: 2000 },
      { label: "Architectural Fee", amount: 1800 },
    ],
  },
  {
    id: "classic",
    name: "Classic",
    size: "1000 sq.ft",
    estimatedCost: "£229,900",
    sourceAsset: "/images/franchise/cost-breakdown/classic.jpg",
    image: "/images/franchise/store-formats/classic.png",
    imageAlt: "What you're buying with the BRIM Classic store — brand, store design, sales systems, training and full operations workflow",
    breakdown: [
      { label: "Fit-Out", amount: 123000 },
      { label: "Equipment", amount: 40000 },
      { label: "CAPEX", amount: 21600 },
      { label: "Licence Fee", amount: 18000 },
      { label: "Agent / Legal", amount: 11000 },
      { label: "Launch Budget", amount: 9000 },
      { label: "Signage", amount: 3500 },
      { label: "POS", amount: 2000 },
      { label: "Architectural Fee", amount: 1800 },
    ],
  },
  {
    id: "signature",
    name: "Signature",
    size: "1350 sq.ft",
    estimatedCost: "£272,600",
    sourceAsset: "/images/franchise/cost-breakdown/signature.jpg",
    image: "/images/franchise/store-formats/signature.png",
    imageAlt: "The BRIM Signature store format — a standalone storefront with dine-in seating",
    breakdown: [
      { label: "Fit-Out", amount: 165000 },
      { label: "Equipment", amount: 40000 },
      { label: "CAPEX", amount: 21600 },
      { label: "Licence Fee", amount: 18000 },
      { label: "Agent / Legal", amount: 11000 },
      { label: "Launch Budget", amount: 10000 },
      { label: "Signage", amount: 3000 },
      { label: "POS", amount: 2000 },
      { label: "Architectural Fee", amount: 2000 },
    ],
  },
  {
    id: "flagship",
    name: "Flagship",
    size: "2000 sq.ft",
    estimatedCost: "£348,600",
    sourceAsset: "/images/franchise/cost-breakdown/flagship.jpg",
    image: "/images/franchise/store-formats/flagship.png",
    imageAlt: "The BRIM Flagship store format — a large two-level restaurant with mezzanine seating",
    breakdown: [
      { label: "Fit-Out", amount: 241000 },
      { label: "Equipment", amount: 40000 },
      { label: "CAPEX", amount: 21600 },
      { label: "Licence Fee", amount: 18000 },
      { label: "Agent / Legal", amount: 11000 },
      { label: "Launch Budget", amount: 10000 },
      { label: "Signage", amount: 3000 },
      { label: "POS", amount: 2000 },
      { label: "Architectural Fee", amount: 2000 },
    ],
  },
];

export const COST_DISCLAIMER =
  "Please note that the above figures represent indicative costs. Actual costs will be confirmed following site inspection and issuance of final architectural drawings.";

// The category set every StoreFormat.breakdown uses (labels only, no
// amounts — amounts vary per format, so a single figure per category
// would misrepresent the data). Derived from STORE_FORMATS itself so it
// can never drift out of sync with the real breakdown data above.
export const DESIGN_FITOUT_CATEGORIES: string[] = STORE_FORMATS[0].breakdown.map((c) => c.label);

// ---------------------------------------------------------------------
// Franchise Model — BRIM Burgers' Responsibility Matrix (verbatim from
// the source material; wording such as "national campaigns only" is
// preserved exactly and must not be broadened).
// ---------------------------------------------------------------------

export interface ResponsibilityItem {
  number: string;
  title: string;
  description: string;
}

export const RESPONSIBILITY_MATRIX: ResponsibilityItem[] = [
  { number: "01", title: "Ownership of Brand & IP", description: "Owns all brand elements, recipes, SOPs, and trademarks." },
  { number: "02", title: "Store Operations Management", description: "Full operational control FOH/BOH, hiring, training, etc." },
  { number: "03", title: "Staffing (Operations)", description: "Hires and trains staff. It also includes learning and development." },
  { number: "04", title: "Menu Management", description: "Designs and controls centralized menu." },
  { number: "05", title: "Technology & POS", description: "Provides, integrates, and supports POS system." },
  { number: "06", title: "Procurement & Supply Chain", description: "Sources/provides key ingredients and packaging." },
  { number: "07", title: "Digital Marketing", description: "Runs national campaigns only." },
  { number: "08", title: "Customer Experience", description: "Defines service standards and handles complaints." },
  { number: "09", title: "Audits & Compliance", description: "Conducts regular audits, enforces SOP compliance." },
  {
    number: "10",
    title: "Platform Management",
    description:
      "Ensure that optimised campaigns and promotional activities are effectively planned, executed, and monitored across all delivery platforms, including Uber Eats, Deliveroo, and Just Eat.",
  },
];

// ---------------------------------------------------------------------
// Store Development Timeline — a distinct concept from the Franchise
// Journey below: this is what happens during physical store build-out
// once a franchisee is progressing, not how someone becomes a
// franchisee. Durations/concurrency/BOQ qualification verbatim from
// source.
// ---------------------------------------------------------------------

export interface DevelopmentStage {
  title: string;
  duration: string;
  note?: string;
}

export const DEVELOPMENT_TIMELINE: DevelopmentStage[] = [
  { title: "Location Finalization", duration: "2 weeks", note: "Subject to availability." },
  { title: "Architectural Designs 3D & BOQ", duration: "3 weeks" },
  { title: "Equipment Procurement", duration: "6–8 weeks", note: "Concurrent." },
  { title: "Fit-Out and Signage Installation", duration: "6–8 weeks", note: "Leading to opening days." },
  { title: "POS Setup", duration: "2 weeks", note: "Concurrent." },
  { title: "Hiring and Training", duration: "2 weeks", note: "In advance of opening dates." },
  { title: "Project Completion", duration: "8 weeks" },
  { title: "Soft Launch", duration: "Date to be decided" },
];

export const BOQ_NOTE = 'BOQ will give clarity regarding what the soft launch timeline will be. Not a part of the 8-week timeline.';

export const BUDGET_OPTIONS = ["Under £150K", "£150K–£300K", "£300K+", "Need funding guidance"];
export const CONTACT_TIME_OPTIONS = ["Morning (9am–12pm)", "Afternoon (12pm–5pm)", "Evening (5pm–8pm)"];
export const CONTACT_METHOD_OPTIONS = ["Phone", "Email", "WhatsApp"];
export const UNIT_OPTIONS = ["1", "2", "3", "4+"];
