// Product catalogue. Filled in once product details are provided.
export type Product = {
  slug: string;
  name: string;
  for: "men" | "women";
  description: string;
  images: string[];
  inStock: boolean;
  variants: { size: string; price: number }[]; // price in BDT
};

export const products: Product[] = [];
