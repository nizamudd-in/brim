export interface Category {
  slug: string;
  label: string;
  blurb: string;
}

// Fixed display order for the menu page — sections and sticky nav both
// follow this sequence.
export const CATEGORIES: Category[] = [
  { slug: "burgers", label: "Burgers", blurb: "Where it all began — flame-charred, double-stacked, built without compromise." },
  { slug: "sandos", label: "Sandos", blurb: "The burger, reimagined between sliced brioche, for when a bun won't do." },
  { slug: "brim-box", label: "BRIM Box", blurb: "One box, every element — the whole flat-top experience in a single tray." },
  { slug: "hot-dogs", label: "Hot Dogs", blurb: "Frankfurters done our way — smoked, loaded, unapologetically messy." },
  { slug: "brim-tots", label: "BRIM Tots", blurb: "Potato, breaded, smashed with sauce — the side that steals the show." },
  { slug: "fries", label: "Fries", blurb: "Skin-on, curly, sweet — cut, seasoned, and finished to order." },
  { slug: "sides", label: "Sides", blurb: "Small plates built for sharing. Or not." },
  { slug: "dips", label: "Dips", blurb: "The details that finish the plate." },
  { slug: "jr-brim", label: "JR BRIM", blurb: "Smaller portions. Same standard." },
  { slug: "shakes", label: "Shakes", blurb: "Thick enough to need a spoon." },
  { slug: "desserts", label: "Desserts", blurb: "The last word, every time." },
  { slug: "drinks", label: "Drinks", blurb: "Something cold, alongside something great." },
];

export interface FilterTag {
  slug: string;
  label: string;
}

export const FILTER_TAGS: FilterTag[] = [
  { slug: "veg", label: "Veggie" },
  { slug: "beef", label: "Beef" },
  { slug: "chicken", label: "Chicken" },
  { slug: "spicy", label: "Spicy" },
  { slug: "cheesy", label: "Cheesy" },
  { slug: "sweet", label: "Sweet" },
];
