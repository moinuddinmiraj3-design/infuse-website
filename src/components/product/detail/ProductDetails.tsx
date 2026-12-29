import type { Product } from "@/data/products";
import { productPage } from "@/content/product";
import { productDetails } from "@/data/productDetails";
import Icon from "@/components/ui/Icon";

export function Row({ title, children, open = false }: { title: string; children: React.ReactNode; open?: boolean }) {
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
  const d = productDetails[product.slug];
  const label = "font-semibold text-black/85";
  return (
    <div className="mx-auto max-w-5xl border-t border-line">
      <Row title="Description" open>
        <p className="font-heading text-lg font-medium tracking-[-0.02em] text-black">
          <span className="uppercase">{product.name}</span> – {product.tagline.replace(/\.$/, "")}
        </p>
        {(d?.about ?? [product.profile ?? ph.description]).map((t) => (
          <p key={t} className="mt-3">{t}</p>
        ))}
      </Row>
      <Row title="Fragrance Notes">
        {d ? (
          <>
            <dl className="grid grid-cols-[auto_minmax(0,1fr)] gap-x-6 gap-y-3">
              {(["top", "heart", "base"] as const).map((tier) => (
                <div key={tier} className="contents">
                  <dt className={label}>{tier === "top" ? "Top notes" : tier === "heart" ? "Heart notes" : "Base notes"}</dt>
                  <dd>{d.pyramid[tier].join(", ")}</dd>
                </div>
              ))}
            </dl>
            {product.noteList && (
              <p className="mt-5"><span className={label}>Main accords: </span>{dot(product.noteList)}</p>
            )}
          </>
        ) : product.noteList ? dot(product.noteList) : ph.notes}
      </Row>
      <Row title="Longevity & Projection">
        <dl className="space-y-4">
          <div>
            <dt className={label}>Longevity: {product.performance?.longevity ?? ph.longevity}</dt>
            {d && <dd className="mt-1">{d.longevity}</dd>}
          </div>
          <div>
            <dt className={label}>Projection: {product.performance?.projection ?? ph.projection}</dt>
            {d && <dd className="mt-1">{d.projection}</dd>}
          </div>
        </dl>
      </Row>
      <Row title="Ideal For">
        {d ? (
          <>
            <p>{d.idealFor}</p>
            <p className="mt-4"><span className={label}>Best for: </span>{dot(product.bestFor)}</p>
          </>
        ) : product.profile ? dot(product.bestFor) : ph.bestFor}
      </Row>
      <Row title="How to Apply">{productPage.howToApply}</Row>
      <Row title="Delivery & Payment">{productPage.delivery}</Row>
    </div>
  );
}
