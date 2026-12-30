import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { combos, itemsOf } from "@/data/products";
import ProductGallery from "@/components/product/detail/ProductGallery";
import AlignToGallery from "@/components/product/detail/AlignToGallery";
import ProductInfo from "@/components/product/detail/ProductInfo";
import ProductCard from "@/components/product/ProductCard";
import ComboDetails from "@/components/product/detail/ComboDetails";
import ComboFaq from "@/components/product/detail/ComboFaq";
import ProductMoments from "@/components/product/detail/ProductMoments";
import ProductMarquee from "@/components/product/detail/ProductMarquee";
import ProductReviews from "@/components/product/detail/ProductReviews";
import Heading from "@/components/ui/Heading";

// One template for every combo, built like the product page: gallery and buy box on top,
// then the same sections as a product page (details, how-to, notes, reviews), the other combos and the FAQ.
export function generateStaticParams() {
  return combos.map((c) => ({ slug: c.slug }));
}

const find = (slug: string) => combos.find((c) => c.slug === slug);

export async function generateMetadata({ params }: PageProps<"/combos/[slug]">): Promise<Metadata> {
  const c = find((await params).slug);
  if (!c) return {};
  return { title: `${c.name} | Infuse Fragrance`, description: `${c.name}: ${c.tagline}, perfume oils in one order.` };
}

// Combo gallery (Moin's order): 1 = the clean shot, 2 = the same shot with the names written on,
// 3 = a combo-specific shot where one exists (THIRD), else a placeholder. Files: /images/products/gallery/<slug>-<n>-<240|700|1254>.<avif|webp>
const THIRD: Record<string, string> = {
  "hawas-combo": "Ice or Fire? Take both, ৳390 off",
  "blood-and-fire": "Date or hangout, Hawas Fire and Vampire Blood, ৳390 off",
  "super-trio": "Blueberry Musk, Hawas Fire and Vampire Blood on a chessboard, ৳500 off with free delivery",
};
const photos = (slug: string, name: string) => {
  const named = { src: `/images/products/gallery/${slug}-2`, alt: `${name}: the bottles together, with their names` };
  return [
    { src: `/images/products/gallery/${slug}-1`, alt: `${name}: the bottles together` },
    // With an offer shot, it goes second and the named shot moves to third (Moin's order).
    ...(THIRD[slug]
      ? [{ src: `/images/products/gallery/${slug}-3`, alt: `${name}: ${THIRD[slug]}` }, named]
      : [named, { alt: `${name}, in the box`, label: "Combo photo: in the box\n1:1 · 1254 × 1254 px" }]),
  ];
};

export default async function ComboPage({ params }: PageProps<"/combos/[slug]">) {
  const combo = find((await params).slug);
  if (!combo) notFound();
  const inside = itemsOf(combo);
  const others = combos.filter((c) => c.slug !== combo.slug);

  return (
    <>
      <section className="px-4 pb-16 pt-4 lg:px-8 lg:pb-28 lg:pt-6">
        <div className="grid grid-cols-[minmax(0,1fr)] gap-8 lg:grid-cols-[minmax(0,0.88fr)_minmax(0,1fr)] lg:gap-14 xl:gap-20">
          <ProductGallery images={photos(combo.slug, combo.name)} />
          <AlignToGallery>
            <ProductInfo product={combo} />
          </AlignToGallery>
        </div>
      </section>

      <section aria-label="Combo details" className="px-4 pb-16 lg:px-8 lg:pb-28">
        <ComboDetails combo={combo} />
      </section>

      <ProductMoments />
      {/* The scrolling notes line: every note across the set, each once. */}
      <ProductMarquee product={{ ...combo, noteList: [...new Set(inside.flatMap((p) => p.noteList ?? []))] }} />
      <ProductReviews slug={combo.slug} slugs={combo.items} />

      <section className="px-4 pb-16 lg:px-8 lg:pb-28">
        <Heading text="More [Combos]" className="text-center text-[2rem] sm:text-[40px] lg:text-[48px]" />
        <div className="mx-auto mt-10 grid max-w-3xl grid-cols-2 gap-x-3 gap-y-8 sm:gap-x-5 lg:mt-12">
          {others.map((c) => (
            <ProductCard key={c.slug} product={c} />
          ))}
        </div>
      </section>
      <ComboFaq combo={combo} />
    </>
  );
}
