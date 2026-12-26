"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { supabase } from "@/lib/supabase";
import { formatPrice } from "@/data/products";
import { districts } from "@/content/checkout";
import { buttonClass } from "@/components/ui/Button";
import Eyebrow from "@/components/ui/Eyebrow";
import Heading from "@/components/ui/Heading";
import Icon from "@/components/ui/Icon";
import AuthView from "./AuthView";
import { useAccount, type AccountProfile } from "./useAccount";

type OrderRow = {
  id: string;
  created_at: string;
  lines: { name: string; size?: string; qty: number }[];
  total: number;
  status: string;
  district: string;
};

const statusLabel: Record<string, string> = {
  placed: "Placed",
  confirmed: "Confirmed",
  shipped: "On the way",
  delivered: "Delivered",
  cancelled: "Cancelled",
};

const box = "rounded-2xl border border-line p-5 sm:p-7";
const boxTitle = "font-heading text-[22px] font-medium leading-tight tracking-[-0.04em] sm:text-[24px]";
const label = "mb-1.5 block text-[14px] font-medium text-black";
const field =
  "w-full rounded-xl border border-line bg-white px-4 py-3 text-[15px] text-black outline-none transition-colors placeholder:text-black/40 focus:border-primary";

// /account: the sign-in form for visitors, the dashboard for signed-in customers.
export default function AccountPage() {
  const { session, profile, setProfile, ready } = useAccount();
  if (!ready) return <div className="min-h-[70vh]" />;
  if (!session || !profile) return <AuthView mode="login" />;
  return <Dashboard userId={session.user.id} email={session.user.email ?? ""} profile={profile} onSaved={setProfile} />;
}

function Dashboard({
  userId,
  email,
  profile,
  onSaved,
}: {
  userId: string;
  email: string;
  profile: AccountProfile;
  onSaved: (p: AccountProfile) => void;
}) {
  const [orders, setOrders] = useState<OrderRow[] | null>(null);
  const [saving, setSaving] = useState<"" | "busy" | "done" | "error">("");

  useEffect(() => {
    supabase!
      .from("orders")
      .select("id, created_at, lines, total, status, district")
      .eq("user_id", userId)
      .order("created_at", { ascending: false })
      .then(({ data }) => setOrders((data as OrderRow[]) ?? []));
  }, [userId]);

  const save = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const next = {
      name: String(f.get("name") ?? "").trim(),
      phone: String(f.get("phone") ?? "").trim(),
      district: String(f.get("district") ?? ""),
      address: String(f.get("address") ?? "").trim(),
    };
    setSaving("busy");
    const { error } = await supabase!.from("profiles").upsert({ id: userId, ...next, updated_at: new Date().toISOString() });
    setSaving(error ? "error" : "done");
    if (!error) onSaved(next);
  };

  const first = profile.name.split(/\s+/)[0] || "there";

  return (
    <article className="px-4 pb-16 pt-6 lg:px-8 lg:pb-28 lg:pt-10">
      <nav aria-label="Breadcrumb" className="mx-auto max-w-6xl text-[13px] text-black/60">
        <Link href="/" className="hover:text-primary">Home</Link>
        <span className="mx-2">/</span>
        <span className="text-black">My account</span>
      </nav>

      <header className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-6 pb-10 pt-8 sm:flex-row sm:items-end lg:pb-14 lg:pt-12">
        <div>
          <Eyebrow>My account</Eyebrow>
          <Heading as="h1" text={`Hi, [${first}]`} className="mt-3 text-[2.5rem] sm:text-[56px] lg:text-[64px]" />
          <p className="mt-3 text-[15px] text-black/70">{email}</p>
        </div>
        <button type="button" onClick={() => supabase!.auth.signOut()} className={buttonClass("outline")}>
          Sign out
        </button>
      </header>

      <div className="mx-auto grid max-w-6xl items-start gap-4 lg:grid-cols-[minmax(0,1fr)_420px] lg:gap-6">
        <section className={box}>
          <h2 className={`${boxTitle} mb-5`}>Your orders</h2>
          {orders === null ? (
            <p className="text-[15px] text-black/60">Loading your orders…</p>
          ) : orders.length === 0 ? (
            <div className="py-8 text-center">
              <Icon name="bag" size={36} className="mx-auto text-primary/40" />
              <p className="mt-3 text-[15px] text-black/70">No orders yet. Your first one will show up here.</p>
              <Link href="/shop" className={buttonClass("primary", "mt-5")}>Shop perfumes</Link>
            </div>
          ) : (
            <ul className="divide-y divide-line">
              {orders.map((o) => (
                <li key={o.id} className="flex flex-wrap items-start justify-between gap-3 py-4 first:pt-0">
                  <div className="min-w-0">
                    <p className="font-heading text-[17px] font-medium tracking-[-0.02em]">{o.id}</p>
                    <p className="mt-0.5 text-[13px] text-black/60">
                      {new Date(o.created_at).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" })} · {o.district}
                    </p>
                    <p className="mt-1.5 text-[14px] text-black/75">
                      {o.lines.map((l) => `${l.name}${l.size ? ` ${l.size}` : ""} × ${l.qty}`).join(", ")}
                    </p>
                  </div>
                  <div className="text-right">
                    <span className="inline-block rounded-full bg-primary/10 px-3 py-1 text-[12px] font-medium text-primary">
                      {statusLabel[o.status] ?? o.status}
                    </span>
                    <p className="mt-2 text-[15px] font-semibold">{formatPrice(o.total)}</p>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </section>

        <aside className="space-y-4 lg:space-y-6">
          <form onSubmit={save} onInput={() => saving && setSaving("")} className={box}>
            <h2 className={`${boxTitle} mb-1`}>Delivery details</h2>
            <p className="mb-5 text-[14px] text-black/60">Saved here, filled in for you at checkout.</p>
            <div className="space-y-4">
              <div>
                <label htmlFor="p-name" className={label}>Your name</label>
                <input id="p-name" name="name" defaultValue={profile.name} autoComplete="name" className={field} />
              </div>
              <div>
                <label htmlFor="p-phone" className={label}>Phone</label>
                <input id="p-phone" name="phone" type="tel" defaultValue={profile.phone} autoComplete="tel" placeholder="01XXXXXXXXX" className={field} />
              </div>
              <div>
                <label htmlFor="p-address" className={label}>Detailed address</label>
                <input id="p-address" name="address" defaultValue={profile.address} autoComplete="street-address" placeholder="House, road, area and thana" className={field} />
              </div>
              <div>
                <label htmlFor="p-district" className={label}>District</label>
                <select id="p-district" name="district" defaultValue={profile.district} className={field}>
                  <option value="">Choose your district</option>
                  {districts.map((d) => (
                    <option key={d} value={d}>{d}</option>
                  ))}
                </select>
              </div>
            </div>
            <button type="submit" disabled={saving === "busy"} className={buttonClass("primary", "mt-6 w-full disabled:opacity-60")}>
              {saving === "busy" ? "Saving…" : saving === "done" ? "Saved" : "Save details"}
            </button>
            {saving === "error" && <p className="mt-3 text-[14px] text-primary">Couldn&apos;t save. Please try again.</p>}
          </form>

          <Link href="/loyalty-card" className={`${box} flex items-center justify-between hover:border-black/40`}>
            <span className="flex items-center gap-3">
              <span className="flex h-10 w-10 items-center justify-center rounded-full bg-primary text-secondary">
                <Icon name="star" size={18} />
              </span>
              <span className="font-heading text-[18px] font-medium tracking-[-0.02em]">Loyalty card</span>
            </span>
            <Icon name="arrow" size={20} />
          </Link>
        </aside>
      </div>
    </article>
  );
}
