import rawProducts from "@/data/products.json";

export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  calories: number;
  category: string;
  image: string;
  halal: boolean;
  tags: string[];
  featured: boolean;
}

export const PRODUCTS: Product[] = rawProducts as Product[];

export const productsByCategory = (slug: string): Product[] =>
  PRODUCTS.filter((p) => p.category === slug);

/** Feature-tag display vocabulary — maps the internal filter/search tags
 * (also used by CategoryNav's filter chips) onto the premium pill labels
 * shown on cards. Tags outside this map (e.g. beef/chicken/cheesy/sweet)
 * still work for search/filter, they just don't render as a card pill. */
const DISPLAY_TAG_LABELS: Record<string, string> = {
  popular: "Best Seller",
  new: "Limited",
  veg: "Plant Based",
  spicy: "Spicy",
};

export const displayTags = (tags: string[]): string[] =>
  tags.map((t) => DISPLAY_TAG_LABELS[t]).filter((t): t is string => Boolean(t));

export const formatPrice = (price: number): string => `£${price.toFixed(2)}`;
