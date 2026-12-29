// Product catalogue.
// PLACEHOLDER DATA: notes, moods and the men/women split are not final.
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
  // Real product details, filled in as they arrive.
  blurb?: string; // short sales line; **text** is shown bold in the brand colour
  profile?: string; // "Fragrance Profile" line (reference, not shown as is)
  noteList?: string[]; // flat list of notes
  performance?: { longevity: string; projection: string };
  sizes?: { label: string; price: number | null; regular?: number }[]; // e.g. [{ label: "6 ml", price: 450 }]. Empty = no size picker.
  strength: number; // 1-5
  longevity: number; // 1-5
  image?: string; // base path without size, e.g. "/images/products/vampire-blood" (files: -640 and -1000, .avif + .webp)
  badge?: "Best Seller" | "New" | "Limited" | "Our Pick";
  inStock: boolean;
  price: number | null; // BDT, null until set
  compareAtPrice?: number | null;
  items?: string[]; // combos only: the slugs of the perfumes inside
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
  // Every scent comes in these three sizes, at the same prices.
  sizes: [
    { label: "6 ml", price: 490 },
    { label: "12 ml", price: 890 },
    { label: "15 ml", price: 1090 },
  ],
  inStock: true,
  price: 490,
  ...extra,
});

export const products: Product[] = [
  p("vampire-blood", "Vampire Blood", "men", "bold", "Dark, deep and hard to forget.",
    { top: ["Note"], heart: ["Note"], base: ["Note"] }, {
      badge: "Best Seller",
      blurb: "Dark berries and sweet fruit sink into warm amber and musky woods. Lasts **7–12 hours** with **strong, mysterious projection**, made for date nights and winter evenings.",
      profile: "Dark berries and juicy fruit, warm amber, soft musk and a smooth woody base.",
      noteList: ["Berry", "Fruity", "Amber", "Musk", "Sweet", "Woody", "Dark Floral", "Warm Spicy"],
      performance: { longevity: "7–12 Hours", projection: "Strong & Mysterious" },
      bestFor: ["Evening Wear", "Date Night", "Winter", "Special Occasions", "Bold Fragrance Lovers"],
    }),
  p("blueberry-musk", "Blueberry Musk", "men", "sweet", "Juicy berries over a soft, clean musk.",
    { top: ["Note"], heart: ["Note"], base: ["Note"] }, {
      blurb: "Juicy blueberry and sweet fruit over a soft, clean musk. Lasts **6–10 hours** with **moderate, pleasant projection**, easy to wear every day.",
      profile: "Ripe blueberry and fresh fruit up top, a light floral touch, then soft vanilla, musk and woods.",
      noteList: ["Blueberry", "Fruity", "Musk", "Sweet", "Floral", "Vanilla", "Woody", "Fresh"],
      performance: { longevity: "6–10 Hours", projection: "Moderate & Pleasant" },
      bestFor: ["Daily Wear", "Casual Outings", "Summer Days", "College", "Sweet Fragrance Lovers"],
    }),
  p("khamrah", "Khamrah", "men", "woody", "Warm, spicy and made for evenings out.",
    { top: ["Note"], heart: ["Note"], base: ["Note"] }, {
      badge: "Best Seller",
      blurb: "Warm cinnamon, creamy vanilla and amber that settle into soft woods. Lasts **8–12 hours** with **strong, rich projection**, made for winter nights and special occasions.",
      profile: "Spiced cinnamon and sweet vanilla, glowing amber, then a smooth woody musk base.",
      noteList: ["Cinnamon", "Vanilla", "Amber", "Sweet", "Warm Spicy", "Woody", "Musk", "Oriental"],
      performance: { longevity: "8–12 Hours", projection: "Strong & Rich" },
      bestFor: ["Evening Wear", "Winter", "Special Occasions", "Date Night", "Gourmand Lovers"],
    }),
  p("hawas-ice", "Hawas Ice", "men", "fresh", "Cool and fresh, perfect for hot days.",
    { top: ["Note"], heart: ["Note"], base: ["Note"] }, {
      blurb: "Icy citrus, sea air and clean musk for hot days. Lasts **6–10 hours** with **moderate to strong projection**, easy for the office or the gym.",
      profile: "Icy citrus freshness, marine accords, smooth musk, and crisp woody notes.",
      noteList: ["Citrus", "Marine", "Aquatic", "Fresh Spicy", "Musk", "Woody", "Amber", "Aromatic"],
      performance: { longevity: "6–10 Hours", projection: "Moderate to Strong" },
      bestFor: ["Daily Wear", "Summer Days", "Office", "Gym", "Fresh Fragrance Lovers"],
    }),
  p("hawas-fire", "Hawas Fire", "men", "bold", "The warmer, spicier side of Hawas.",
    { top: ["Note"], heart: ["Note"], base: ["Note"] }, {
      badge: "New",
      blurb: "Citrus up front, then smoky woods and warm amber musk. Lasts **8–12 hours** with **strong, powerful projection**, made for winter evenings and nights out.",
      profile: "Fresh citrus energy, spicy aromatics, smoky woods, and warm amber musk.",
      noteList: ["Citrus", "Fresh Spicy", "Aromatic", "Smoky", "Amber", "Musk", "Woody", "Marine"],
      performance: { longevity: "8–12 Hours", projection: "Strong & Powerful" },
      bestFor: ["Evening Wear", "Daily Wear", "Winter", "Night Out", "Confident Lifestyle"],
    }),
  p("dior-sauvage", "Dior Sauvage", "men", "fresh", "Fresh, sharp and easy to wear every day.",
    { top: ["Note"], heart: ["Note"], base: ["Note"] }, {
      badge: "Best Seller",
      blurb: "Bright citrus and spice over a warm, woody finish. Lasts **8–12 hours** with **strong, noticeable projection**, from the office to dinner in any season.",
      profile: "Bright citrus freshness, aromatic spices, smooth ambroxan warmth, and woody musk.",
      noteList: ["Bergamot", "Fresh Spicy", "Aromatic", "Woody", "Musk", "Amber", "Citrus", "Ambroxan"],
      performance: { longevity: "8–12 Hours", projection: "Strong & Noticeable" },
      bestFor: ["Daily Wear", "Office", "Evening Wear", "All Seasons", "Modern Gentlemen"],
    }),
  p("swy", "Stronger With You", "men", "sweet", "Sweet and smooth with a cosy finish.",
    { top: ["Note"], heart: ["Note"], base: ["Note"] }, {
      blurb: "Warm vanilla and a nutty sweetness with lavender and soft spice. Lasts **6–10 hours** with **moderate, elegant projection**, easy from the office to evenings out, all year.",
      profile: "Aromatic lavender and herbs up front, a soft nutty, spicy heart, then warm balsamic vanilla.",
      noteList: ["Vanilla", "Sweet", "Balsamic", "Nutty", "Aromatic", "Lavender", "Powdery", "Herbal", "Soft Spicy", "Warm Spicy"],
      performance: { longevity: "6–10 Hours", projection: "Moderate & Elegant" },
      bestFor: ["Day & Night", "All Seasons", "Daily Wear", "Office", "Evening Outings", "Elegant Lifestyle"],
    }),
  p("ultra-male", "JPG Ultra Male", "men", "sweet", "Bold, sweet and built to get noticed.",
    { top: ["Note"], heart: ["Note"], base: ["Note"] }, {
      blurb: "Sweet vanilla and juicy fruit lifted by lavender and warm cinnamon. Lasts **7–10 hours** with **strong, rich projection**, made for winter nights and date nights.",
      profile: "Juicy fruit and fresh lavender up front, warm cinnamon spice in the heart, then a soft, powdery vanilla finish.",
      noteList: ["Vanilla", "Fruity", "Aromatic", "Sweet", "Cinnamon", "Warm Spicy", "Fresh Spicy", "Lavender", "Powdery", "Green"],
      performance: { longevity: "7–10 Hours", projection: "Strong & Rich" },
      bestFor: ["Night", "Winter", "Evening Wear", "Special Occasions", "Date Night", "Gourmand Fragrance Lovers"],
    }),
  p("le-male-elixir", "JPG Le Male Elixir", "men", "woody", "Rich and warm with a honeyed edge.",
    { top: ["Note"], heart: ["Note"], base: ["Note"] }, {
      blurb: "Golden honey and rich vanilla with lavender, warm amber and a smooth tobacco finish. Lasts **8–12 hours** with **strong, rich projection**, made for winter nights and date nights.",
      profile: "Fresh lavender and a green lift up front, golden honey and amber in the heart, then deep vanilla and smooth tobacco.",
      noteList: ["Vanilla", "Sweet", "Honey", "Aromatic", "Amber", "Lavender", "Tobacco", "Green", "Fresh Spicy", "Powdery"],
      performance: { longevity: "8–12 Hours", projection: "Strong & Rich" },
      bestFor: ["Night", "Winter", "Evening Wear", "Date Night", "Special Occasions", "Sweet Fragrance Lovers"],
    }),
  p("pink-chiffon", "Pink Chiffon", "women", "sweet", "Soft, sweet and light as fabric.",
    { top: ["Note"], heart: ["Note"], base: ["Note"] }, {
      badge: "New",
      blurb: "Sweet fruit and soft florals on a light vanilla musk. Lasts **6–10 hours** with **soft, moderate projection**, easy for college, outings and warm days.",
      profile: "Fresh fruit and soft petals up top, a powdery sweetness, then vanilla, musk and light woods.",
      noteList: ["Fruity", "Floral", "Vanilla", "Musk", "Sweet", "Powdery", "Soft Woody", "Fresh"],
      performance: { longevity: "6–10 Hours", projection: "Moderate & Soft" },
      bestFor: ["Daily Wear", "Casual Outings", "College", "Spring & Summer", "Feminine Fragrance Lovers"],
    }),
  p("gucci-flora", "Gucci Flora", "women", "fresh", "Bright florals for any time of day.",
    { top: ["Note"], heart: ["Note"], base: ["Note"] }, {
      badge: "Best Seller",
      blurb: "Fresh florals and a bright citrus lift on a soft musky base. Lasts **6–10 hours** with **moderate, elegant projection**, right for the office and everyday wear.",
      profile: "Bright citrus and white flowers, a powdery sweet heart, then clean musk and soft woods.",
      noteList: ["Floral", "Citrus", "White Floral", "Musk", "Woody", "Sweet", "Powdery", "Fresh"],
      performance: { longevity: "6–10 Hours", projection: "Moderate & Elegant" },
      bestFor: ["Daily Wear", "Office", "Casual Outings", "Spring & Summer", "Feminine Fragrance Lovers"],
    }),
  p("kayali-marshmallow", "Kayali Marshmallow", "women", "sweet", "Fluffy, sugary and impossible to dislike.",
    { top: ["Note"], heart: ["Note"], base: ["Note"] }, {
      blurb: "Juicy strawberry, soft marshmallow and creamy coconut on whipped vanilla. Lasts **6–10 hours** with **high, rich projection**, sweet enough for date night and easy for every day.",
      profile: "Strawberry and crisp apple with a little citrus, then orange blossom and fluffy marshmallow, settling into coconut, sugared raspberry, vanilla and sandalwood.",
      noteList: ["Strawberry", "Pink Lady Apple", "Citrus", "Orange Blossom", "Marshmallow", "Coconut", "Raspberry Sugar", "Vanilla", "Sandalwood"],
      performance: { longevity: "6–10 Hours", projection: "High & Rich" },
      bestFor: ["Daily Wear", "Casual Outings", "Evening Wear", "Date Night", "Sweet Fragrance Lovers"],
    }),
];

export const bestSellers = products.filter((x) => x.badge === "Best Seller");
export const newIn = products.filter((x) => x.badge === "New");
export const bySlugs = (slugs: string[]) =>
  slugs.map((s) => products.find((p) => p.slug === s)).filter((p): p is Product => Boolean(p));
export const forHim = products.filter((x) => x.for === "men");
export const forHer = products.filter((x) => x.for === "women");

export const formatPrice = (n: number | null) =>
  n === null ? "৳ —" : `৳ ${n.toLocaleString("en-IN")}`;

// Product page gallery: 3 square photos per product (studio, mood, notes breakdown).
// Files: /images/products/gallery/<slug>-<n>-<700|1254>.<avif|webp>
// Photo 2 (the styled mood shot) is not in the gallery: it is the FAQ photo instead (moodPhotoOf).
export const galleryOf = (p: Product) =>
  ([[1, "studio shot"], [3, "notes breakdown"], [4, "6 ml bottle in hand"], [5, "12 ml bottle in hand"], [6, "15 ml bottle in hand"]] as const).map(([n, kind]) => ({
    src: `/images/products/gallery/${p.slug}-${n}`,
    alt: `${p.name} perfume oil, ${kind}`,
  }));

export const moodPhotoOf = (p: Product) => ({
  src: `/images/products/gallery/${p.slug}-2`,
  alt: `${p.name} perfume oil with its notes, styled shot`,
});

// Related products for the product page: same audience first, then the rest.
export const relatedTo = (p: Product, n = 4) =>
  [...products.filter((x) => x.slug !== p.slug && x.for === p.for), ...products.filter((x) => x.for !== p.for)].slice(0, n);

// Card price: "৳ 490 – ৳ 1,090" across sizes, or the one price.
export const priceRange = (p: Product) => {
  const all = (p.sizes ?? []).map((x) => x.price).filter((x): x is number => x !== null);
  if (all.length < 2 || Math.min(...all) === Math.max(...all)) return formatPrice(all[0] ?? p.price);
  return `${formatPrice(Math.min(...all))} – ${formatPrice(Math.max(...all))}`;
};

// Price for a chosen size; falls back to the product price.
export const priceOf = (p: Product, size?: string) =>
  p.sizes?.find((s) => s.label === size)?.price ?? p.price;

// Combos: two or three of our scents sold together. Name and contents are final;
// a price still waiting for real details is null (shows as "৳ —").
// Each size's regular price is the bottles bought one by one, so the saving is always real.
const combo = (slug: string, name: string, items: string[], prices: (number | null)[] = [null, null, null]): Product => ({
  slug,
  name,
  items,
  for: "men",
  mood: "bold",
  tagline: items.map((i) => products.find((x) => x.slug === i)?.name ?? i).join(" + "),
  notes: { top: [], heart: [], base: [] },
  bestFor: [],
  strength: 3,
  longevity: 3,
  // Every bottle in a combo is the same size. Prices to come.
  // Duos read "6 ml + 6 ml"; trios "6 + 6 + 6 ml" so the label still fits its button.
  sizes: ["6", "12", "15"].map((ml, n) => ({
    label: items.length === 2 ? `${ml} ml + ${ml} ml` : `${items.map(() => ml).join(" + ")} ml`,
    price: prices[n],
    regular: items.reduce((sum, i) => sum + (products.find((x) => x.slug === i)?.sizes?.[n]?.price ?? 0), 0),
  })),
  inStock: true,
  price: null,
  // Card photo (4:5 crop of the combo shot): /images/products/<slug>-640|1000
  image: `/images/products/${slug}`,
});

// Trio Combo offer: any 3 scents, all the same size. Prices are final (Moin, 30 Dec 2026):
// 6 ml ৳1,350 (৳120 off), 12 ml ৳2,350 (৳320 off), 15 ml ৳2,770 (৳500 off) + free delivery.
// freeDelivery: where the 15 ml trio's free delivery applies ("all" = anywhere in Bangladesh).
export const trioOffer = {
  slug: "build-your-trio",
  prices: [1350, 2350, 2770] as (number | null)[],
  freeDelivery: "all" as "all" | "inside",
};

export const combos: Product[] = [
  {
    ...combo("super-trio", "Super Trio", ["vampire-blood", "hawas-fire", "blueberry-musk"], trioOffer.prices),
    badge: "Our Pick",
    // Our own pick: one bottle for each part of the week (from each scent's "Best for").
    blurb: "Our pick of three, one for each part of your week: **Blueberry Musk** for every day, **Hawas Fire** for evenings out and **Vampire Blood** for date nights.",
  },
  combo("hawas-combo", "Hawas Combo", ["hawas-ice", "hawas-fire"], [900, 1580, 1790]),
  combo("blood-and-fire", "Blood & Fire", ["vampire-blood", "hawas-fire"], [900, 1580, 1790]),
];

// A trio the customer picks themselves. The slug carries the picks ("trio:khamrah,swy,swy"),
// so the cart can rebuild it after a reload. Returns null if a pick isn't one of our scents.
// Its photo (cart and checkout only): /images/products/build-your-trio-640, three plain bottles.
export const customTrio = (picks: string[]): Product | null =>
  picks.length === 3 && picks.every((s) => products.some((x) => x.slug === s))
    ? { ...combo(`trio:${picks.join(",")}`, "Your Trio", picks, trioOffer.prices), image: "/images/products/build-your-trio" }
    : null;

// Everything that can go in the cart.
export const catalogue = [...products, ...combos];
export const findInCatalogue = (slug: string) =>
  slug.startsWith("trio:") ? customTrio(slug.slice(5).split(",")) : (catalogue.find((p) => p.slug === slug) ?? null);

// Any 15 ml trio (ready-made or picked) comes with free delivery.
export const hasFreeDelivery = (p: Product, size?: string) => (p.items?.length ?? 0) === 3 && !!size?.startsWith("15");

export const hrefOf = (p: Product) =>
  p.slug.startsWith("trio:") ? `/combos/${trioOffer.slug}` : p.items ? `/combos/${p.slug}` : `/products/${p.slug}`;
export const itemsOf = (p: Product) => bySlugs(p.items ?? []);

// Biggest saving across a combo's sizes, for "Save up to ৳ 300" on cards.
export const bestSaving = (p: Product) =>
  Math.max(0, ...(p.sizes ?? []).map((x) => (x.price !== null && x.regular ? x.regular - x.price : 0)));
