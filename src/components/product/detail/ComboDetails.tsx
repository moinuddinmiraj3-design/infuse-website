import { itemsOf, type Product } from "@/data/products";
import { productPage } from "@/content/product";
import { productDetails } from "@/data/productDetails";
import { Row } from "./ProductDetails";

const dot = (l: string[]) => l.join(" • ");
const label = "font-semibold text-black/85";

// The combo version of the details rows: every row covers each perfume in the set,
// using the same details as that perfume's own page.
export default function ComboDetails({ combo }: { combo: Product }) {
  const ph = productPage.placeholders;
  const inside = itemsOf(combo).map((p) => ({ p, d: productDetails[p.slug] }));
  const each = (render: (x: (typeof inside)[number]) => React.ReactNode) =>
    inside.map((x) => (
      <div key={x.p.slug} className="mt-5 first:mt-0">
        <p className="font-heading text-lg font-medium tracking-[-0.02em] text-black">{x.p.name}</p>
        <div className="mt-1.5">{render(x)}</div>
      </div>
    ));
  return (
    <div className="mx-auto max-w-5xl border-t border-line">
      <Row title="Description">
        <p className="mb-5">
          {combo.name} brings together {inside.map((x) => x.p.name).join(inside.length > 2 ? ", " : " and ").replace(/, ([^,]*)$/, " and $1")} in one order.
        </p>
        {each(({ p, d }) => (
          <>
            <p className="text-black/85">{p.tagline}</p>
            {(d?.about ?? [p.profile ?? ph.description]).map((t) => (
              <p key={t} className="mt-2">{t}</p>
            ))}
          </>
        ))}
      </Row>
      <Row title="Fragrance Notes">
        {each(({ p, d }) =>
          d ? (
            <dl className="grid grid-cols-[auto_minmax(0,1fr)] gap-x-6 gap-y-2">
              {(["top", "heart", "base"] as const).map((tier) => (
                <div key={tier} className="contents">
                  <dt className={label}>{tier === "top" ? "Top notes" : tier === "heart" ? "Heart notes" : "Base notes"}</dt>
                  <dd>{d.pyramid[tier].join(", ")}</dd>
                </div>
              ))}
            </dl>
          ) : p.noteList ? dot(p.noteList) : ph.notes,
        )}
      </Row>
      <Row title="Longevity & Projection">
        {each(({ p, d }) => (
          <dl className="space-y-2">
            <div>
              <dt className={label}>Longevity: {p.performance?.longevity ?? ph.longevity}</dt>
              {d && <dd className="mt-1">{d.longevity}</dd>}
            </div>
            <div>
              <dt className={label}>Projection: {p.performance?.projection ?? ph.projection}</dt>
              {d && <dd className="mt-1">{d.projection}</dd>}
            </div>
          </dl>
        ))}
      </Row>
      <Row title="Ideal For">{each(({ d, p }) => (d ? d.idealFor : p.profile ? dot(p.bestFor) : ph.bestFor))}</Row>
      <Row title="How to Apply">{productPage.howToApply}</Row>
      <Row title="Delivery & Payment">{productPage.delivery}</Row>
    </div>
  );
}
