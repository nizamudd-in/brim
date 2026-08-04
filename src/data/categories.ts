export interface Category {
  slug: string;
  label: string;
}

// Fixed display order for the menu page — sections and sticky nav both
// follow this sequence.
export const CATEGORIES: Category[] = [
  { slug: "burgers", label: "Burgers" },
  { slug: "sandos", label: "Sandos" },
  { slug: "brim-box", label: "BRIM Box" },
  { slug: "hot-dogs", label: "Hot Dogs" },
  { slug: "brim-tots", label: "BRIM Tots" },
  { slug: "fries", label: "Fries" },
  { slug: "sides", label: "Sides" },
  { slug: "dips", label: "Dips" },
  { slug: "jr-brim", label: "JR BRIM" },
  { slug: "shakes", label: "Shakes" },
  { slug: "desserts", label: "Desserts" },
  { slug: "drinks", label: "Drinks" },
];

export interface FilterTag {
  slug: string;
  label: string;
}

export const FILTER_TAGS: FilterTag[] = [
  { slug: "veg", label: "Veg" },
  { slug: "chicken", label: "Chicken" },
  { slug: "beef", label: "Beef" },
  { slug: "spicy", label: "Spicy" },
  { slug: "sweet", label: "Sweet" },
  { slug: "cheesy", label: "Cheesy" },
  { slug: "plant-based", label: "Plant Based" },
];
