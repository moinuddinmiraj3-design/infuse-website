// Product catalogue.
// PLACEHOLDER DATA: prices, sizes, notes, moods and the men/women split are not final.
// Replace them with the real product content when it's ready.

export type Gender = "men" | "women";
export type Mood = "fresh" | "sweet" | "woody" | "bold";

export type Product = {
  slug: string;
  name: string;
  for: Gender;
  mood: Mood;
  tagline: string;
  notes: { top: string[]; heart: string[]; base: string[] };
  bestFor: string[];
  strength: number; // 1-5
  longevity: number; // 1-5
  image?: string; // base path without size, e.g. "/images/products/vampire-blood" (files: -600.webp and -1200.webp)
  badge?: "Best Seller" | "New" | "Limited";
  inStock: boolean;
  price: number | null; // BDT, null until set
  compareAtPrice?: number | null;
};

const p = (
  slug: string,
  name: string,
  gender: Gender,
  mood: Mood,
  tagline: string,
  notes: Product["notes"],
  extra: Partial<Product> = {},
): Product => ({
  slug,
  name,
  for: gender,
  mood,
  tagline,
  notes,
  bestFor: ["Day", "Night"],
  strength: 3,
  longevity: 3,
  image: `/images/products/${slug}`,
  inStock: true,
  price: null,
  ...extra,
});

export const products: Product[] = [
  p("vampire-blood", "Vampire Blood", "men", "bold", "Dark, deep and hard to forget.",
    { top: ["Note"], heart: ["Note"], base: ["Note"] }, { badge: "Best Seller" }),
  p("blueberry-musk", "Blueberry Musk", "men", "sweet", "Juicy berries over a soft, clean musk.",
    { top: ["Note"], heart: ["Note"], base: ["Note"] }),
  p("khamrah", "Khamrah", "men", "woody", "Warm, spicy and made for evenings out.",
    { top: ["Note"], heart: ["Note"], base: ["Note"] }, { badge: "Best Seller" }),
  p("hawas-ice", "Hawas Ice", "men", "fresh", "Cool and fresh, perfect for hot days.",
    { top: ["Note"], heart: ["Note"], base: ["Note"] }),
  p("hawas-fire", "Hawas Fire", "men", "bold", "The warmer, spicier side of Hawas.",
    { top: ["Note"], heart: ["Note"], base: ["Note"] }, { badge: "New" }),
  p("dior-sauvage", "Dior Sauvage", "men", "fresh", "Fresh, sharp and easy to wear every day.",
    { top: ["Note"], heart: ["Note"], base: ["Note"] }, { badge: "Best Seller" }),
  p("swy", "SWY", "men", "sweet", "Sweet and smooth with a cosy finish.",
    { top: ["Note"], heart: ["Note"], base: ["Note"] }),
  p("ultra-male", "Ultra Male", "men", "sweet", "Bold, sweet and built to get noticed.",
    { top: ["Note"], heart: ["Note"], base: ["Note"] }),
  p("le-male-elixir", "Le Male Elixir", "men", "woody", "Rich and warm with a honeyed edge.",
    { top: ["Note"], heart: ["Note"], base: ["Note"] }),
  p("pink-chiffon", "Pink Chiffon", "women", "sweet", "Soft, sweet and light as fabric.",
    { top: ["Note"], heart: ["Note"], base: ["Note"] }, { badge: "New" }),
  p("gucci-flora", "Gucci Flora", "women", "fresh", "Bright florals for any time of day.",
    { top: ["Note"], heart: ["Note"], base: ["Note"] }, { badge: "Best Seller" }),
  p("kyle-marshmallow", "Kyle Marshmallow", "women", "sweet", "Fluffy, sugary and impossible to dislike.",
    { top: ["Note"], heart: ["Note"], base: ["Note"] }),
];

export const bestSellers = products.filter((x) => x.badge === "Best Seller");
export const newIn = products.filter((x) => x.badge === "New");
export const bySlugs = (slugs: string[]) =>
  slugs.map((s) => products.find((p) => p.slug === s)).filter((p): p is Product => Boolean(p));
export const forHim = products.filter((x) => x.for === "men");
export const forHer = products.filter((x) => x.for === "women");

export const formatPrice = (n: number | null) =>
  n === null ? "৳ —" : `৳ ${n.toLocaleString("en-IN")}`;
