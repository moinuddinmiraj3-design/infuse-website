import type { Product } from "@/data/products";
import { productPage } from "@/content/product";
import Eyebrow from "@/components/ui/Eyebrow";
import Heading from "@/components/ui/Heading";
import ImagePlaceholder from "@/components/ui/ImagePlaceholder";

// Three photos in a row after the details, with a short heading above. Scrolls sideways on phones.
export default function ProductMoments({ product }: { product: Product }) {
  const m = productPage.moments;
  return (
    <section className="pb-16 lg:pb-24">
      <div className="px-4 text-center">
        <Eyebrow className="justify-center">{m.eyebrow}</Eyebrow>
        <Heading text={m.title} className="mt-3 text-[2.1rem] sm:text-[44px] lg:text-[48px]" />
      </div>
      <div className="no-scrollbar mt-10 flex snap-x snap-mandatory gap-3 overflow-x-auto px-4 lg:mt-12 lg:grid lg:grid-cols-3 lg:gap-4 lg:overflow-visible lg:px-8">
        {[1, 2, 3].map((n) => (
          <ImagePlaceholder
            key={n}
            label={`${product.name} ${m.imageNote.replace("{n}", String(n))}`}
            className="aspect-[4/5] w-[78%] shrink-0 snap-start rounded-xl sm:w-[45%] lg:w-auto"
          />
        ))}
      </div>
    </section>
  );
}
