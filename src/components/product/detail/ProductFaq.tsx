import { moodPhotoOf, type Product } from "@/data/products";
import { productDetails } from "@/data/productDetails";
import { productPage } from "@/content/product";
import FaqBlock from "@/components/ui/FaqBlock";
import Picture from "@/components/ui/Picture";

// Questions about this one scent, built from its details, in the same layout as the home page FAQ.
export default function ProductFaq({ product }: { product: Product }) {
  const d = productDetails[product.slug];
  if (!d || !product.performance) return null;
  const { name } = product;
  const items = [
    { q: "What does it smell like?", a: d.about.join(" ") },
    { q: "How long does it last?", a: `${product.performance.longevity} on the skin. ${d.longevity}` },
    { q: "How strong is it?", a: `The projection is ${product.performance.projection.toLowerCase().replace("&", "and")}. ${d.projection}` },
    { q: "When should I wear it?", a: d.idealFor },
    { q: "Is this the original designer perfume?", a: `No. ${name} Perfume Oil is our own perfume oil, made to be dabbed on. It isn't poured from an original branded bottle, and we never sell it as one. Decants of original perfumes are coming soon.` },
    { q: "How do I apply a perfume oil?", a: productPage.howToApply },
  ];
  return (
    <FaqBlock
      id="product-faq"
      title={productPage.faqTitle}
      items={items}
      image={
        // Desktop: one fixed height (--faq-h, see FaqBlock); opening answers never changes it. Square photo, cropped to fill the tall frame; the bottle sits in the middle so only the sides are trimmed.
        <div className="aspect-[4/5] w-full overflow-hidden rounded-xl lg:aspect-auto lg:h-[var(--faq-h,720px)] lg:rounded-2xl">
          <Picture
            {...moodPhotoOf(product)}
            widths={[700, 1254]}
            sizes="(min-width: 1024px) 50vw, 100vw"
            className="h-full w-full object-cover"
          />
        </div>
      }
    />
  );
}
