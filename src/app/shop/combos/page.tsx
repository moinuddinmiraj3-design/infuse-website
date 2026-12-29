import type { Metadata } from "next";
import Link from "next/link";
import { combos, formatPrice, trioOffer } from "@/data/products";
import { buttonClass } from "@/components/ui/Button";
import ProductCard from "@/components/product/ProductCard";
import Heading from "@/components/ui/Heading";

export const metadata: Metadata = {
  title: "Combos | Infuse Fragrance",
  description: "Infuse perfume oil combos: two or three of our scents in one order.",
};

// Combos listing, laid out like the shop page: title on top, then the cards.
export default function Page() {
  return (
    <section className="px-4 pb-16 pt-8 lg:px-8 lg:pb-28 lg:pt-12">
      <div className="mx-auto max-w-2xl text-center">
        <Heading as="h1" text="Shop [Combos]" className="text-[2.4rem] sm:text-[48px] lg:text-[60px]" />
        <p className="mt-3 text-balance text-[15px] leading-relaxed text-black/70 lg:text-base">
          Two or three of our scents in one order, for less than buying them one by one. Choose a set we picked to go together, or build your own trio in any mix you like.
        </p>
        <Link href="/shop" className="mt-3 inline-block text-[14px] font-medium text-primary underline underline-offset-2">
          Shop all
        </Link>
      </div>
      <div className="mx-auto mt-8 grid max-w-[1100px] grid-cols-2 gap-x-3 gap-y-8 sm:gap-x-5 lg:mt-10 lg:grid-cols-3 lg:gap-y-10">
        {combos.map((c) => (
          <ProductCard key={c.slug} product={c} />
        ))}
      </div>
      {/* Build-your-own trio: after our picks, in the brand colour so the deal stands out. */}
      <div className="mx-auto mt-14 flex max-w-[1100px] flex-col gap-5 rounded-2xl bg-primary px-5 py-6 text-secondary sm:px-8 lg:mt-20 lg:flex-row lg:items-center lg:justify-between lg:py-7">
        <div>
          <p className="text-[12px] font-semibold uppercase tracking-[0.14em] text-secondary/70">Trio Combo · Save up to {formatPrice(500)}</p>
          <h2 className="mt-1.5 font-heading text-[26px] font-medium leading-tight tracking-[-0.04em] sm:text-[30px]">Rather choose your own three?</h2>
          <p className="mt-2 text-[15px] leading-relaxed text-secondary/85">
            Pick any 3 scents in one size and pay less:{" "}
            <span className="whitespace-nowrap">6 ml for {formatPrice(trioOffer.prices[0])}</span> · <span className="whitespace-nowrap">12 ml for {formatPrice(trioOffer.prices[1])}</span> ·{" "}
            <span className="whitespace-nowrap font-semibold text-secondary">15 ml for {formatPrice(trioOffer.prices[2])} with free delivery</span>
          </p>
        </div>
        <Link href={`/combos/${trioOffer.slug}`} className={buttonClass("cream", "shrink-0")}>
          Build Your Trio
        </Link>
      </div>
    </section>
  );
}
