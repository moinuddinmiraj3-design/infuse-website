import type { Metadata } from "next";
import Link from "next/link";
import { buttonClass } from "@/components/ui/Button";
import Eyebrow from "@/components/ui/Eyebrow";
import Heading from "@/components/ui/Heading";

export const metadata: Metadata = {
  title: "Combos | Infuse Fragrance",
  description: "Infuse perfume oil combos are coming soon.",
};

// Holding page until the combo sets (names, bottles, prices) are ready.
export default function Page() {
  return (
    <article className="px-4 pb-16 pt-6 lg:px-8 lg:pb-28 lg:pt-10">
      <nav aria-label="Breadcrumb" className="text-[13px] text-black/60">
        <Link href="/" className="hover:text-primary">Home</Link>
        <span className="mx-2">/</span>
        <Link href="/shop" className="hover:text-primary">Shop</Link>
        <span className="mx-2">/</span>
        <span className="text-black">Combos</span>
      </nav>
      <div className="mx-auto max-w-2xl pt-16 text-center lg:pt-24">
        <Eyebrow className="justify-center">Combos</Eyebrow>
        <Heading as="h1" text="Combos Are [Coming Soon]" className="mt-3 text-balance text-[2.5rem] sm:text-[56px] lg:text-[64px]" />
        <p className="mx-auto mt-5 max-w-lg text-[15px] leading-relaxed text-black/75 sm:text-base">
          We&apos;re putting together sets of scents that work beautifully side by side. Until they land, pick your own favourites from the full range.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Link href="/shop" className={buttonClass("primary")}>Shop all perfumes</Link>
          <Link href="/shop/best-sellers" className={buttonClass("outline")}>See best sellers</Link>
        </div>
      </div>
    </article>
  );
}
