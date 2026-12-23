import type { Product } from "@/data/products";
import { productPage } from "@/content/product";
import Icon from "@/components/ui/Icon";

function Row({ title, children, open = false }: { title: string; children: React.ReactNode; open?: boolean }) {
  return (
    <details open={open} className="group border-b border-line">
      <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-5 outline-none focus-visible:underline sm:py-6 [&::-webkit-details-marker]:hidden">
        <span className="display text-xl leading-snug sm:text-[22px]">{title}</span>
        <Icon name="plus" size={20} className="shrink-0 transition-transform duration-300 group-open:rotate-45" />
      </summary>
      <div className="max-w-3xl pb-7 text-[15px] leading-relaxed text-black/75 sm:text-base">{children}</div>
    </details>
  );
}

const dot = (l: string[]) => l.join(" • ");

// Second section of the product page: the description open, the other details stacked as rows below it.
export default function ProductDetails({ product }: { product: Product }) {
  const ph = productPage.placeholders;
  return (
    <div className="mx-auto max-w-5xl border-t border-line">
      <Row title="Description" open>
        <p className="font-heading text-lg font-medium tracking-[-0.02em] text-black">
          <span className="uppercase">{product.name}</span> – {product.tagline.replace(/\.$/, "")}
        </p>
        <p className="mt-3">{product.profile ?? ph.description}</p>
      </Row>
      <Row title="Fragrance Notes">{product.noteList ? dot(product.noteList) : ph.notes}</Row>
      <Row title="Longevity & Projection">
        <dl className="space-y-2">
          <div>
            <dt className="inline font-semibold text-black/85">Longevity: </dt>
            <dd className="inline">{product.performance?.longevity ?? ph.longevity}</dd>
          </div>
          <div>
            <dt className="inline font-semibold text-black/85">Projection: </dt>
            <dd className="inline">{product.performance?.projection ?? ph.projection}</dd>
          </div>
        </dl>
      </Row>
      <Row title="Ideal For">{product.profile ? dot(product.bestFor) : ph.bestFor}</Row>
      <Row title="How to Apply">{productPage.howToApply}</Row>
      <Row title="Delivery & Payment">{productPage.delivery}</Row>
    </div>
  );
}
