// Shop page copy. Filters come from each product's "for" and "mood" in src/data/products.ts.
export const shop = {
  all: { title: "Shop [All Scents]", text: "Perfume oils for him and her. Filter by mood and find the one that feels like you." },
  men: { title: "Shop [For Him]", text: "From fresh everyday scents to warm, bold evening oils." },
  women: { title: "Shop [For Her]", text: "Soft florals and sweet scents that stay close all day." },
  best: { title: "Best [Sellers]", text: "The scents our customers come back for again and again." },
  new: { title: "New [In]", text: "The latest oils to join the Infuse range." },
  sorts: [
    { id: "featured", label: "Featured" },
    { id: "best", label: "Best sellers first" },
    { id: "az", label: "Name: A to Z" },
    { id: "za", label: "Name: Z to A" },
  ],
  empty: "No scents match these filters yet.",
} as const;
