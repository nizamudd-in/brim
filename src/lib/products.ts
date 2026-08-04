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
}

export const PRODUCTS: Product[] = rawProducts as Product[];

export const productsByCategory = (slug: string): Product[] =>
  PRODUCTS.filter((p) => p.category === slug);

export const formatPrice = (price: number): string => `£${price.toFixed(2)}`;
