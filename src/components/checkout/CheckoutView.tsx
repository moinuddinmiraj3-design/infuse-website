"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useCart, type CartItem } from "@/components/cart/CartProvider";
import { formatPrice, hasFreeDelivery, priceOf, trioOffer } from "@/data/products";
import { areaOf, checkout as c, confirmed as done, deliveryAreas, districts, metroChoice, type AreaId } from "@/content/checkout";
import { whatsappLink } from "@/config/site";
import { buttonClass } from "@/components/ui/Button";
import Eyebrow from "@/components/ui/Eyebrow";
import Heading from "@/components/ui/Heading";
import Icon from "@/components/ui/Icon";
import ImagePlaceholder from "@/components/ui/ImagePlaceholder";
import { supabase } from "@/lib/supabase";
import { useAccount } from "@/components/account/useAccount";
import { emptyProfile, loadProfile, saveOrder, saveProfile, type Profile } from "@/lib/account";

type Line = { slug: string; name: string; size?: string; qty: number; price: number; image?: string };
type Order = {
  id: string;
  name: string;
  phone: string;
  area: AreaId;
  district: string;
  address: string;
  note: string;
  lines: Line[];
  subtotal: number;
  charge: number;
};

// The last order placed in this tab, so a reload still shows the thank-you screen.
const LAST = "infuse-order";

const label = "mb-1.5 block text-[14px] font-medium text-black";
const field =
  "w-full rounded-xl border border-line bg-white px-4 py-3 text-[15px] text-black outline-none transition-colors placeholder:text-black/40 focus:border-primary";
const withIcon = `${field} pl-12`;
const box = "rounded-2xl border border-line p-5 sm:p-7";
const boxTitle = "font-heading text-[22px] font-medium leading-tight tracking-[-0.04em] sm:text-[24px]";

// Bangladesh mobile numbers: 01XXXXXXXXX, with or without +88.
const cleanPhone = (v: string) => v.replace(/[\s-]/g, "").replace(/^\+?88/, "");
const validPhone = (v: string) => /^01[3-9]\d{8}$/.test(cleanPhone(v));

const toLines = (items: CartItem[]): Line[] =>
  items.map(({ product, size, qty }) => ({
    slug: product.slug,
    name: product.items ? `${product.name}: ${product.tagline}` : product.name,
    size,
    qty,
    price: priceOf(product, size) ?? 0,
    image: product.image,
  }));

const orderMessage = (o: Order) =>
  [
    `New order ${o.id}`,
    "",
    ...o.lines.map((l) => `• ${l.name}${l.size ? ` (${l.size})` : ""} × ${l.qty} = ${formatPrice(l.price * l.qty)}`),
    "",
    `Subtotal: ${formatPrice(o.subtotal)}`,
    `Delivery (${deliveryAreas.find((a) => a.id === o.area)?.label}): ${formatPrice(o.charge)}`,
    `Total: ${formatPrice(o.subtotal + o.charge)}`,
    "",
    `Name: ${o.name}`,
    `Phone: ${o.phone}`,
    `Address: ${o.address}, ${o.district}`,
    ...(o.note ? [`Note: ${o.note}`] : []),
    "Payment: Cash on delivery",
  ].join("\n");

function Field({
  id,
  label: text,
  icon,
  error,
  optional = false,
  children,
}: {
  id: string;
  label: string;
  icon?: string;
  error?: string;
  optional?: boolean;
  children: React.ReactNode;
}) {
  return (
    <div>
      <label htmlFor={`f-${id}`} className={`${label} ${optional ? "text-black/60" : ""}`}>
        {text}
        {!optional && <span className="ml-1 text-primary">*</span>}
      </label>
      <div className="relative">
        {icon && <Icon name={icon} size={20} className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-primary" />}
        {children}
      </div>
      {error && <p className="mt-1.5 text-[13px] text-primary">{error}</p>}
    </div>
  );
}

function Breadcrumb({ here }: { here: string }) {
  return (
    <nav aria-label="Breadcrumb" className="mx-auto max-w-6xl text-[13px] text-black/60">
      <Link href="/" className="hover:text-primary">Home</Link>
      <span className="mx-2">/</span>
      <span className="text-black">{here}</span>
    </nav>
  );
}

function Lines({ lines }: { lines: Line[] }) {
  return (
    <ul className="divide-y divide-line">
      {lines.map((l, i) => (
        <li key={i} className="flex items-center gap-4 py-4 first:pt-0">
          <div className="relative shrink-0">
            {l.image ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={`${l.image}-640.webp`} alt="" width={64} height={76} className="h-[76px] w-16 rounded-lg bg-sand object-cover" />
            ) : (
              <ImagePlaceholder className="h-[76px] w-16 rounded-lg" />
            )}
            <span className="absolute -right-2 -top-2 flex h-6 min-w-6 items-center justify-center rounded-full bg-primary px-1.5 text-[12px] font-semibold text-secondary">
              {l.qty}
            </span>
          </div>
          <div className="min-w-0 flex-1">
            <p className="font-heading text-[17px] leading-tight text-primary">{l.name}</p>
            {l.size && <p className="mt-0.5 text-[13px] text-black/60">{l.size}</p>}
          </div>
          <p className="text-[15px] font-semibold">{formatPrice(l.price * l.qty)}</p>
        </li>
      ))}
    </ul>
  );
}

function Totals({ subtotal, charge }: { subtotal: number; charge: number | null }) {
  const row = "flex justify-between text-[15px]";
  return (
    <div className="mt-5 space-y-2 border-t border-line pt-5">
      <div className={row}>
        <span className="text-black/70">Subtotal</span>
        <span>{formatPrice(subtotal)}</span>
      </div>
      <div className={row}>
        <span className="text-black/70">Delivery</span>
        <span className={charge === 0 ? "font-semibold text-primary" : ""}>{charge === null ? "Choose your area" : charge === 0 ? "Free" : formatPrice(charge)}</span>
      </div>
      <div className="flex items-baseline justify-between border-t border-line pt-4">
        <span className="font-heading text-[20px] font-medium tracking-[-0.04em]">Total</span>
        <span className="font-heading text-[24px] font-medium tracking-[-0.04em] text-primary">
          {formatPrice(subtotal + (charge ?? 0))}
        </span>
      </div>
    </div>
  );
}

function Confirmed({ order, onDone }: { order: Order; onDone: () => void }) {
  const first = order.name.trim().split(/\s+/)[0];
  return (
    <article className="px-4 pb-16 pt-6 lg:px-8 lg:pb-28 lg:pt-10">
      <Breadcrumb here={done.eyebrow} />
      <header className="mx-auto max-w-3xl pb-10 pt-8 text-center lg:pb-14 lg:pt-12">
        <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-primary text-secondary">
          <Icon name="check" size={26} />
        </span>
        <Eyebrow className="mt-6 justify-center">{done.eyebrow} · {order.id}</Eyebrow>
        <Heading as="h1" text={done.title(first)} className="mt-3 text-[2.5rem] sm:text-[56px] lg:text-[64px]" />
        <p className="mx-auto mt-5 max-w-xl text-[15px] leading-relaxed text-black/75 sm:text-base">{done.intro}</p>
      </header>

      <ol className={`mx-auto grid max-w-6xl gap-4 lg:gap-6 ${order.charge > 0 ? "md:grid-cols-3" : "md:grid-cols-2"}`}>
        {done.steps.filter((s) => order.charge > 0 || s !== done.steps[1]).map((s, i) => (
          <li key={s.title} className={box}>
            <span className="font-heading text-[15px] font-medium text-primary">0{i + 1}</span>
            <h2 className={`${boxTitle} mt-3`}>{s.title}</h2>
            <p className="mt-2 text-[15px] leading-relaxed text-black/75">{s.text}</p>
          </li>
        ))}
      </ol>

      <div className="mx-auto mt-4 grid max-w-6xl gap-4 lg:mt-6 lg:grid-cols-[minmax(0,1fr)_420px] lg:gap-6">
        <section className={box}>
          <h2 className={boxTitle}>Delivering to</h2>
          <dl className="mt-5 space-y-4 text-[15px]">
            {[
              ["Name", order.name],
              ["Phone", order.phone],
              ["Address", order.address],
              ["District", order.district],
              ["Payment", c.cod],
              ...(order.note ? [["Note", order.note]] : []),
            ].map(([k, v]) => (
              <div key={k} className="grid grid-cols-[96px_1fr] gap-3">
                <dt className="text-black/60">{k}</dt>
                <dd className="whitespace-pre-line">{v}</dd>
              </div>
            ))}
          </dl>
          <div className="mt-8 border-t border-line pt-6">
            <p className="text-[14px] leading-relaxed text-black/70">{done.whatsappHint}</p>
            <div className="mt-4 flex flex-wrap gap-3">
              <a
                href={whatsappLink(orderMessage(order))}
                target="_blank"
                rel="noopener noreferrer"
                className={buttonClass("primary", "gap-2")}
              >
                <Icon name="whatsapp" size={18} />
                {done.whatsappCta}
              </a>
              <Link href="/shop" onClick={onDone} className={buttonClass("outline")}>
                {done.continueCta}
              </Link>

            </div>
          </div>
        </section>
        <aside className={box}>
          <h2 className={`${boxTitle} mb-5`}>{c.summary}</h2>
          <Lines lines={order.lines} />
          <Totals subtotal={order.subtotal} charge={order.charge} />
        </aside>
      </div>
    </article>
  );
}

// Checkout: one page with the customer's details, delivery area and payment on the left
// and the order summary on the right (on top on mobile). Placing the order sends it to
// our WhatsApp with every detail, then shows the thank-you screen.
export default function CheckoutView() {
  const { items, subtotal, clear, hydrated } = useCart();
  const [order, setOrder] = useState<Order | null>(null);
  const [district, setDistrict] = useState("");
  const [metro, setMetro] = useState<AreaId | null>(null);
  const area: AreaId | null = areaOf(district, metro);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [ready, setReady] = useState(false);
  const [saved, setSaved] = useState<Profile>(emptyProfile);
  const account = useAccount();

  // A signed-in customer's saved details win over what this browser remembers.
  useEffect(() => {
    const p = account.profile;
    if (!p) return;
    // eslint-disable-next-line react-hooks/set-state-in-effect -- copying the loaded profile into the form
    setSaved((old) => ({
      name: p.name || old.name,
      phone: p.phone || old.phone,
      district: p.district || old.district,
      address: p.address || old.address,
    }));
    if (p.district) setDistrict(p.district);
  }, [account.profile]);

  useEffect(() => {
    const p = loadProfile();
    // eslint-disable-next-line react-hooks/set-state-in-effect -- reading browser storage after mount
    setSaved(p);
    if (p.district) setDistrict(p.district);
    try {
      const saved = sessionStorage.getItem(LAST);
      // eslint-disable-next-line react-hooks/set-state-in-effect -- reading browser storage after mount
      if (saved) setOrder(JSON.parse(saved));
    } catch {}
    setReady(true);
  }, []);

  const finish = () => {
    try {
      sessionStorage.removeItem(LAST);
    } catch {}
  };

  if (!ready || !hydrated || !account.ready) return <div className="min-h-[60vh]" />;
  if (order && items.length === 0) return <Confirmed order={order} onDone={finish} />;

  // A 15 ml trio in the cart makes delivery free (everywhere, or inside Dhaka Metro only, per trioOffer).
  const freeTrio = items.some((i) => hasFreeDelivery(i.product, i.size));
  const free = freeTrio && (trioOffer.freeDelivery === "all" || area === "inside");
  const areaCharge = deliveryAreas.find((a) => a.id === area)?.charge ?? null;
  const charge = areaCharge === null ? null : free ? 0 : areaCharge;

  const submit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const get = (k: string) => String(f.get(k) ?? "").trim();
    const next: Record<string, string> = {};
    if (!get("name")) next.name = "Please enter your name.";
    if (!validPhone(get("phone"))) next.phone = "Enter an 11-digit mobile number, like 01XXXXXXXXX.";
    if (!district) next.district = "Choose your district.";
    else if (!area) next.metro = metroChoice.error;
    if (get("address").length < 10) next.address = "Please add your full address so the courier can find you.";
    setErrors(next);
    if (Object.keys(next).length) {
      document.getElementById(`f-${Object.keys(next)[0]}`)?.focus();
      return;
    }
    const placed: Order = {
      id: `INF-${Date.now().toString(36).slice(-6).toUpperCase()}`,
      name: get("name"),
      phone: cleanPhone(get("phone")),
      area: area!,
      district,
      address: get("address"),
      note: get("note"),
      lines: toLines(items),
      subtotal,
      charge: charge!,
    };
    window.open(whatsappLink(orderMessage(placed)), "_blank", "noopener");
    saveProfile({ name: placed.name, phone: placed.phone, district, address: placed.address });
    if (supabase) {
      const userId = account.session?.user.id ?? null;
      const lines = placed.lines.map(({ image: _i, ...l }) => l);
      supabase
        .from("orders")
        .insert({
          id: placed.id,
          user_id: userId,
          name: placed.name,
          phone: placed.phone,
          district,
          address: placed.address,
          note: placed.note,
          lines,
          subtotal,
          delivery_charge: placed.charge,
          total: subtotal + placed.charge,
        })
        .then(({ error }) => error && console.error("Order not saved", error.message));
      if (userId)
        supabase.from("profiles").upsert({ id: userId, name: placed.name, phone: placed.phone, district, address: placed.address, updated_at: new Date().toISOString() }).then(() => {});
    }
    saveOrder({ id: placed.id, date: new Date().toISOString(), lines: placed.lines.map(({ image: _i, ...l }) => l), subtotal, charge: placed.charge });
    try {
      sessionStorage.setItem(LAST, JSON.stringify(placed));
    } catch {}
    setOrder(placed);
    clear();
    window.scrollTo({ top: 0 });
  };

  if (items.length === 0) {
    return (
      <article className="px-4 pb-16 pt-6 lg:px-8 lg:pb-28 lg:pt-10">
        <Breadcrumb here={c.label} />
        <div className="mx-auto flex max-w-xl flex-col items-center py-20 text-center">
          <Icon name="bag" size={40} className="text-primary/40" />
          <h1 className="mt-4 font-heading text-[28px] font-medium tracking-[-0.04em]">Your cart is empty</h1>
          <p className="mt-2 text-[15px] text-black/75">{c.empty}</p>
          <Link href="/shop" className={buttonClass("primary", "mt-6")}>{c.emptyCta}</Link>
        </div>
      </article>
    );
  }

  const ring = (k: string) => (errors[k] ? " border-primary" : "");

  return (
    <article className="px-4 pb-16 pt-6 lg:px-8 lg:pb-28 lg:pt-10">
      <Breadcrumb here={c.label} />
      <header className="mx-auto max-w-3xl pb-10 pt-8 text-center lg:pb-14 lg:pt-12">
        <Eyebrow className="justify-center">{c.eyebrow}</Eyebrow>
        <Heading as="h1" text={c.title} className="mt-3 text-[2.5rem] sm:text-[56px] lg:text-[64px]" />
        <p className="mx-auto mt-5 max-w-xl text-[15px] leading-relaxed text-black/75 sm:text-base">{c.intro}</p>
      </header>

      <form
        key={`${saved.name}|${saved.phone}|${saved.address}`}
        noValidate
        onSubmit={submit}
        onInput={(e) => {
          const k = (e.target as HTMLInputElement).name;
          if (errors[k]) setErrors(({ [k]: _gone, ...rest }) => rest);
        }}
        className="mx-auto grid max-w-6xl items-start gap-4 lg:grid-cols-[minmax(0,1fr)_420px] lg:gap-6"
      >
        <aside className={`${box} lg:sticky lg:top-24 lg:order-2`}>
          <h2 className={`${boxTitle} mb-5`}>{c.summary}</h2>
          <Lines lines={toLines(items)} />
          <Totals subtotal={subtotal} charge={charge} />
        </aside>

        <div className="space-y-4 lg:order-1 lg:space-y-6">
          <section className={box}>
            <h2 className={boxTitle}>{c.details}</h2>
            <div className="relative mb-6 mt-4 h-px bg-line">
              <span className="absolute left-0 top-0 h-0.5 w-16 -translate-y-1/4 bg-primary" />
            </div>
            <div className="space-y-5">
              <Field id="name" label={c.name} icon="user" error={errors.name}>
                <input id="f-name" name="name" defaultValue={saved.name} autoComplete="name" className={withIcon + ring("name")} />
              </Field>
              <Field id="phone" label={c.phone} icon="phone" error={errors.phone}>
                <input id="f-phone" name="phone" defaultValue={saved.phone} type="tel" inputMode="tel" autoComplete="tel" placeholder="01XXXXXXXXX" className={withIcon + ring("phone")} />
              </Field>
              <Field id="address" label={c.address} icon="pin" error={errors.address}>
                <input id="f-address" name="address" defaultValue={saved.address} autoComplete="street-address" placeholder={c.addressHint} className={withIcon + ring("address")} />
              </Field>
              <Field id="district" label={c.district} error={errors.district}>
                <select
                  id="f-district"
                  name="district"
                  value={district}
                  onChange={(e) => {
                    setDistrict(e.target.value);
                    setMetro(null);
                    setErrors(({ district: _gone, metro: _m, ...rest }) => rest);
                  }}
                  className={`${field} appearance-none pr-11${district ? "" : " text-black/40"}${ring("district")}`}
                >
                  <option value="" disabled>{c.districtHint}</option>
                  {districts.map((d) => (
                    <option key={d} value={d} className="text-black">{d}</option>
                  ))}
                </select>
                <svg aria-hidden viewBox="0 0 24 24" className="pointer-events-none absolute right-4 top-1/2 h-4 w-4 -translate-y-1/2 fill-none stroke-black/60" strokeWidth={1.8}><path d="M6 9l6 6 6-6" /></svg>
              </Field>
              {district === "Dhaka" && (
                <fieldset id="f-metro" tabIndex={-1} className="-mt-1 outline-none">
                  <legend className="mb-2 text-[14px] font-medium">{metroChoice.label}</legend>
                  <div className="grid gap-2 sm:grid-cols-2">
                    {(["inside", "outside"] as const).map((id) => (
                      <label
                        key={id}
                        className={`flex cursor-pointer items-start gap-3 rounded-xl border px-4 py-3 text-[14px] leading-snug transition-colors ${metro === id ? "border-primary bg-primary/5" : errors.metro ? "border-primary/60" : "border-line hover:border-black/30"}`}
                      >
                        <input
                          type="radio"
                          name="metro"
                          value={id}
                          checked={metro === id}
                          onChange={() => {
                            setMetro(id);
                            setErrors(({ metro: _m, ...rest }) => rest);
                          }}
                          className="mt-0.5 accent-[#5B0301]"
                        />
                        <span>
                          {metroChoice[id]}
                          <span className="mt-0.5 block font-semibold">{formatPrice(deliveryAreas.find((a) => a.id === id)!.charge)}</span>
                        </span>
                      </label>
                    ))}
                  </div>
                  {errors.metro && <p className="mt-2 text-[13px] text-primary">{errors.metro}</p>}
                </fieldset>
              )}
              {area && (
                <p className="-mt-2 flex items-center gap-2 text-[14px] text-black/70">
                  <Icon name="truck" size={18} className="text-primary" />
                  {charge === 0 ? (
                    <span className="font-semibold text-primary">Free delivery with your 15 ml Trio</span>
                  ) : (
                    <>Delivery charge ({deliveryAreas.find((a) => a.id === area)?.label}): <span className="font-semibold text-black">{formatPrice(charge)}</span></>
                  )}
                </p>
              )}
              <Field id="note" label={c.note} optional>
                <input id="f-note" name="note" placeholder={c.notePlaceholder} className={field} />
              </Field>
            </div>
          </section>

          <section className={box}>
            <h2 className={`${boxTitle} mb-5`}>{c.payment}</h2>
            <div className="rounded-xl border border-primary bg-primary/5 px-4 py-4">
              <p className="flex items-center gap-3 text-[15px] font-medium">
                <span className="flex h-5 w-5 items-center justify-center rounded-full border border-primary">
                  <span className="h-2.5 w-2.5 rounded-full bg-primary" />
                </span>
                {c.cod}
              </p>
              <p className="mt-2 pl-8 text-[14px] leading-relaxed text-black/70">
                {charge === 0 || (charge === null && freeTrio && trioOffer.freeDelivery === "all")
                  ? c.codFree(formatPrice(subtotal))
                  : c.codText(charge === null ? "৳80 or ৳140" : formatPrice(charge), formatPrice(subtotal))}
              </p>
            </div>
          </section>

          <div className="space-y-4">
            <button type="submit" className={buttonClass("primary", "h-14 w-full text-[17px]")}>
              {c.cta} · {formatPrice(subtotal + (charge ?? 0))}
            </button>
            <p className="text-center text-[13px] text-black/60">
              {c.agree}{" "}
              <Link href="/terms" className="underline hover:text-primary">Terms</Link>,{" "}
              <Link href="/delivery" className="underline hover:text-primary">Shipping</Link> and{" "}
              <Link href="/refund-policy" className="underline hover:text-primary">Returns</Link>.
            </p>
          </div>
        </div>
      </form>
    </article>
  );
}
