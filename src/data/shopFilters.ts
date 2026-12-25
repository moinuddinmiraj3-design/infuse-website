import type { Product } from "@/data/products";

// Shop page filters. Every option is worked out from the product's own details
// (note list and "best for" list), so a new product sorts itself.
export type Option = { id: string; label: string; match: (p: Product) => boolean };
export type Group = { id: string; label: string; open: boolean; options: Option[] };

const has = (list: string[] | undefined, words: string[]) =>
  (list ?? []).some((x) => words.some((w) => x.toLowerCase() === w.toLowerCase()));
const notes = (...words: string[]) => (p: Product) => has(p.noteList, words);
const usedFor = (...words: string[]) => (p: Product) => has(p.bestFor, words);

export const groups: Group[] = [
  {
    id: "for",
    label: "Shop for",
    open: true,
    options: [
      { id: "men", label: "Him", match: (p) => p.for === "men" },
      { id: "women", label: "Her", match: (p) => p.for === "women" },
    ],
  },
  {
    id: "mood",
    label: "Mood",
    open: true,
    options: [
      { id: "fresh", label: "Fresh", match: notes("Fresh", "Fresh Spicy") },
      { id: "citrus", label: "Citrus", match: notes("Citrus", "Bergamot") },
      { id: "aquatic", label: "Aquatic", match: notes("Marine", "Aquatic") },
      { id: "sweet", label: "Sweet", match: notes("Sweet", "Marshmallow", "Raspberry Sugar", "Honey") },
      { id: "vanilla", label: "Vanilla", match: notes("Vanilla") },
      { id: "fruity", label: "Fruity", match: notes("Fruity", "Berry", "Blueberry", "Strawberry", "Pink Lady Apple") },
      { id: "floral", label: "Floral", match: notes("Floral", "White Floral", "Orange Blossom", "Dark Floral") },
      { id: "woody", label: "Woody", match: notes("Woody", "Soft Woody", "Sandalwood") },
      { id: "spicy", label: "Warm & Spicy", match: notes("Warm Spicy", "Cinnamon", "Soft Spicy") },
      { id: "amber", label: "Amber", match: notes("Amber", "Oriental", "Balsamic") },
      { id: "musky", label: "Musky", match: notes("Musk") },
      { id: "aromatic", label: "Aromatic", match: notes("Aromatic", "Lavender", "Herbal") },
      { id: "powdery", label: "Powdery", match: notes("Powdery") },
      { id: "smoky", label: "Smoky", match: notes("Smoky", "Tobacco") },
    ],
  },
  {
    id: "occasion",
    label: "Best for",
    open: true,
    options: [
      { id: "daily", label: "Daily wear", match: usedFor("Daily Wear", "Day & Night") },
      { id: "office", label: "Office", match: usedFor("Office") },
      { id: "college", label: "College", match: usedFor("College") },
      { id: "casual", label: "Casual outings", match: usedFor("Casual Outings") },
      { id: "date", label: "Date night", match: usedFor("Date Night") },
      { id: "evening", label: "Evenings out", match: usedFor("Evening Wear", "Night", "Night Out", "Evening Outings") },
      { id: "special", label: "Special occasions", match: usedFor("Special Occasions") },
      { id: "gym", label: "Gym", match: usedFor("Gym") },
    ],
  },
  {
    id: "season",
    label: "Season",
    open: false,
    options: [
      { id: "summer", label: "Summer", match: usedFor("Summer Days", "Spring & Summer", "All Seasons") },
      { id: "winter", label: "Winter", match: usedFor("Winter", "All Seasons") },
      { id: "all-year", label: "All year", match: usedFor("All Seasons") },
    ],
  },
  {
    id: "pick",
    label: "Highlights",
    open: false,
    options: [
      { id: "best", label: "Best sellers", match: (p) => p.badge === "Best Seller" },
      { id: "new", label: "New in", match: (p) => p.badge === "New" },
      { id: "stock", label: "In stock", match: (p) => p.inStock },
    ],
  },
];

export type Picked = Record<string, string[]>;

// Within a group any picked option can match; every group with picks must match.
export const applyFilters = (list: Product[], picked: Picked) =>
  list.filter((p) =>
    groups.every((g) => {
      const on = picked[g.id] ?? [];
      return on.length === 0 || g.options.some((o) => on.includes(o.id) && o.match(p));
    }),
  );
