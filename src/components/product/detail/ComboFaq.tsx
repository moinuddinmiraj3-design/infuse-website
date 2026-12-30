import { itemsOf, moodPhotoOf, type Product } from "@/data/products";
import { productDetails } from "@/data/productDetails";
import { productPage } from "@/content/product";
import FaqBlock from "@/components/ui/FaqBlock";
import Picture from "@/components/ui/Picture";

// FAQ photo made for each combo (Moin's Figma, square 1:1 so the near-square desktop box trims almost nothing): /images/products/gallery/<slug>-faq-<700|1254>. Others use the first scent's mood shot.
const faqPhoto: Record<string, string> = {
  "super-trio": "Blueberry Musk, Hawas Fire and Vampire Blood on a chessboard",
  "blood-and-fire": "Hawas Fire and Vampire Blood on piano keys",
  "hawas-combo": "Hawas Ice and Hawas Fire on a rock, wrapped in red rope",
};

// Combo questions, answered from the details of each perfume in the set. Same layout as the product FAQ.
export default function ComboFaq({ combo }: { combo: Product }) {
  const inside = itemsOf(combo).filter((p) => productDetails[p.slug] && p.performance);
  if (!inside.length) return null;
  const names = inside.map((p) => p.name);
  const list = names.length > 2 ? `${names.slice(0, -1).join(", ")} and ${names.at(-1)}` : names.join(" and ");
  const items = [
    { q: `What's in the ${combo.name}?`, a: `${list}, each in the size you choose. All bottles in one combo are the same size.` },
    { q: "What do they smell like?", a: inside.map((p) => `${p.name}: ${productDetails[p.slug].about[0]}`).join(" ") },
    { q: "How long do they last?", a: inside.map((p) => `${p.name}: ${p.performance!.longevity} on the skin.`).join(" ") },
    { q: "Are these the original designer perfumes?", a: "No. These are our own perfume oils, made to be dabbed on. They aren't poured from original branded bottles, and we never sell them as such. Decants of original perfumes are coming soon." },
    { q: "How do I apply a perfume oil?", a: productPage.howToApply },
  ];
  return (
    <FaqBlock
      id="product-faq"
      title={productPage.faqTitle}
      items={items}
      image={
        <div className="aspect-[4/5] w-full overflow-hidden rounded-xl lg:aspect-auto lg:h-[var(--faq-h,720px)] lg:rounded-2xl">
          <Picture {...(faqPhoto[combo.slug] ? { src: `/images/products/gallery/${combo.slug}-faq`, alt: faqPhoto[combo.slug] } : moodPhotoOf(inside[0]))} widths={[700, 1254]} sizes="(min-width: 1024px) 50vw, 100vw" className="h-full w-full object-cover" />
        </div>
      }
    />
  );
}
