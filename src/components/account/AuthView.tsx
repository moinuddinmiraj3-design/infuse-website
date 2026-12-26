"use client";

import { useState } from "react";
import { accountsEnabled, supabase } from "@/lib/supabase";
import Link from "next/link";
import { buttonClass } from "@/components/ui/Button";
import Eyebrow from "@/components/ui/Eyebrow";
import Heading from "@/components/ui/Heading";
import Icon from "@/components/ui/Icon";

type Mode = "login" | "register" | "forgot";

const copy = {
  login: {
    eyebrow: "My account",
    title: "Welcome [Back]",
    intro: "Sign in to check out faster and see every order in one place.",
    cta: "Sign in",
    switchText: "New to Infuse?",
    switchCta: "Create an account",
    switchHref: "/register",
  },
  register: {
    eyebrow: "Create account",
    title: "Join [Infuse]",
    intro: "Save your details once and every order after that takes seconds.",
    cta: "Create account",
    switchText: "Already have an account?",
    switchCta: "Sign in",
    switchHref: "/account",
  },
  forgot: {
    eyebrow: "My account",
    title: "Reset Your [Password]",
    intro: "Enter the email you signed up with and we'll send you a link to choose a new password.",
    cta: "Send reset link",
    switchText: "Remembered it?",
    switchCta: "Sign in",
    switchHref: "/account",
  },
};

// Supabase's English error messages, in our own words.
const friendly = (msg: string) => {
  if (/invalid login/i.test(msg)) return "That email and password don't match. Try again or reset your password.";
  if (/already registered|already exists/i.test(msg)) return "There's already an account with this email. Sign in instead.";
  if (/email not confirmed/i.test(msg)) return "Please confirm your email first. Check your inbox for our link.";
  if (/password/i.test(msg) && /characters|weak|short/i.test(msg)) return "Choose a stronger password with at least 8 characters.";
  if (/rate limit|too many/i.test(msg)) return "Too many tries. Please wait a minute and try again.";
  return "Something went wrong. Please try again, or message us on WhatsApp.";
};

const perks = [
  { icon: "truck", text: "Your delivery address saved for next time" },
  { icon: "bag", text: "Every order and its status in one place" },
  { icon: "star", text: "Your loyalty card, always with you" },
] as const;

const label = "mb-1.5 block text-[14px] font-medium text-black";
const field =
  "w-full rounded-xl border border-line bg-white px-4 py-3 text-[15px] text-black outline-none transition-colors placeholder:text-black/40 focus:border-primary";

// Sign in and create account. Layout: brand panel with what an account gives you on the
// left, the form on the right (stacked on mobile).
// Accounts run on Supabase. Until its keys are set (see src/lib/supabase.ts), submitting
// shows a "coming soon" note and points people to guest checkout, so nobody gets stuck.
export default function AuthView({ mode: start }: { mode: Exclude<Mode, "forgot"> }) {
  const [mode, setMode] = useState<Mode>(start);
  const c = copy[mode];
  const [sent, setSent] = useState(false);
  const [show, setShow] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState<{ title: string; text: string } | null>(null);

  const submit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!supabase) return setSent(true);
    const f = new FormData(e.currentTarget);
    const get = (k: string) => String(f.get(k) ?? "").trim();
    setBusy(true);
    setError("");
    const back = `${location.origin}`;
    if (mode === "login") {
      const { error } = await supabase.auth.signInWithPassword({ email: get("email"), password: String(f.get("password")) });
      if (error) setError(friendly(error.message));
      // On success the account page switches to the dashboard by itself.
    } else if (mode === "register") {
      const { data, error } = await supabase.auth.signUp({
        email: get("email"),
        password: String(f.get("password")),
        options: { data: { name: get("name"), phone: get("phone") }, emailRedirectTo: `${back}/account` },
      });
      if (error) setError(friendly(error.message));
      else if (!data.session)
        setNotice({ title: "Check your email", text: `We've sent a link to ${get("email")}. Open it to confirm your account, and you're in.` });
      else location.assign("/account");
    } else {
      const { error } = await supabase.auth.resetPasswordForEmail(get("email"), { redirectTo: `${back}/reset-password` });
      if (error) setError(friendly(error.message));
      else setNotice({ title: "Check your email", text: `If ${get("email")} has an account, a reset link is on its way. It works for one hour.` });
    }
    setBusy(false);
  };

  return (
    <article className="px-4 pb-16 pt-6 lg:px-8 lg:pb-28 lg:pt-10">
      <nav aria-label="Breadcrumb" className="mx-auto max-w-6xl text-[13px] text-black/60">
        <Link href="/" className="hover:text-primary">Home</Link>
        <span className="mx-2">/</span>
        <span className="text-black">{c.eyebrow}</span>
      </nav>

      <div className="mx-auto mt-8 grid max-w-6xl gap-4 lg:mt-12 lg:grid-cols-2 lg:gap-6">
        <section className="flex flex-col justify-between rounded-2xl bg-primary p-6 text-secondary sm:p-10 lg:p-12">
          <div>
            <Eyebrow light>{c.eyebrow}</Eyebrow>
            <Heading as="h1" text={c.title} tone="cream" className="mt-3 text-[2.5rem] text-white sm:text-[56px]" />
            <p className="mt-4 max-w-md text-[15px] leading-relaxed text-secondary/85 sm:text-base">{c.intro}</p>
          </div>
          <ul className="mt-10 space-y-4">
            {perks.map((p) => (
              <li key={p.text} className="flex items-center gap-3 text-[15px]">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-secondary/15">
                  <Icon name={p.icon} size={18} />
                </span>
                {p.text}
              </li>
            ))}
          </ul>
        </section>

        <section className="rounded-2xl border border-line p-6 sm:p-10 lg:p-12">
          {notice ? (
            <div className="flex h-full flex-col justify-center" aria-live="polite">
              <span className="flex h-12 w-12 items-center justify-center rounded-full bg-primary text-secondary">
                <Icon name="check" size={22} />
              </span>
              <h2 className="mt-6 font-heading text-[28px] font-medium leading-tight tracking-[-0.04em] sm:text-[36px]">{notice.title}</h2>
              <p className="mt-3 max-w-md text-[15px] leading-relaxed text-black/75">{notice.text}</p>
              <p className="mt-2 text-[14px] text-black/60">Can&apos;t find it? Check your spam folder.</p>
              <div className="mt-8">
                <Link href="/shop" className={buttonClass("primary")}>Keep shopping</Link>
              </div>
            </div>
          ) : sent ? (
            <div className="flex h-full flex-col justify-center" aria-live="polite">
              <span className="flex h-12 w-12 items-center justify-center rounded-full bg-primary text-secondary">
                <Icon name="spark" size={20} />
              </span>
              <h2 className="mt-6 font-heading text-[28px] font-medium leading-tight tracking-[-0.04em] sm:text-[36px]">Accounts are almost here</h2>
              <p className="mt-3 max-w-md text-[15px] leading-relaxed text-black/75">
                We&apos;re putting the finishing touches on Infuse accounts. Until they open, you can order as a guest. It takes less than a minute, and you pay when your parcel arrives.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <Link href="/shop" className={buttonClass("primary")}>Shop as a guest</Link>
                <button type="button" onClick={() => setSent(false)} className={buttonClass("outline")}>Back</button>
              </div>
            </div>
          ) : (
            <form onSubmit={submit} className="space-y-4">
              <h2 className="mb-6 font-heading text-[28px] font-medium leading-tight tracking-[-0.04em] sm:text-[32px]">{c.cta}</h2>
              {mode === "register" && (
                <>
                  <div>
                    <label htmlFor="a-name" className={label}>Full name</label>
                    <input id="a-name" name="name" required autoComplete="name" className={field} />
                  </div>
                  <div>
                    <label htmlFor="a-phone" className={label}>Mobile number</label>
                    <input id="a-phone" name="phone" type="tel" required autoComplete="tel" placeholder="01XXXXXXXXX" pattern="(\+?88)?01[3-9][0-9]{8}" className={field} />
                  </div>
                </>
              )}
              <div>
                <label htmlFor="a-email" className={label}>Email</label>
                <input id="a-email" name="email" type="email" required autoComplete="email" placeholder="you@example.com" className={field} />
              </div>
              {mode !== "forgot" && <div>
                <div className="mb-1.5 flex items-center justify-between">
                  <label htmlFor="a-pass" className="text-[14px] font-medium text-black">Password</label>
                  {mode === "login" && (
                    <button type="button" onClick={() => (accountsEnabled ? (setMode("forgot"), setError("")) : setSent(true))} className="text-[13px] text-primary underline underline-offset-2">Forgot password?</button>
                  )}
                </div>
                <div className="relative">
                  <input
                    id="a-pass"
                    name="password"
                    type={show ? "text" : "password"}
                    required
                    minLength={mode === "register" ? 8 : undefined}
                    autoComplete={mode === "login" ? "current-password" : "new-password"}
                    placeholder={mode === "register" ? "At least 8 characters" : ""}
                    className={`${field} pr-12`}
                  />
                  <button type="button" onClick={() => setShow((v) => !v)} aria-label={show ? "Hide password" : "Show password"} className="absolute right-3 top-1/2 -translate-y-1/2 p-1 text-black/50 hover:text-primary">
                    <Icon name="eye" size={18} />
                  </button>
                </div>
              </div>}
              {error && <p role="alert" className="rounded-xl bg-primary/5 px-4 py-3 text-[14px] text-primary">{error}</p>}
              <button type="submit" disabled={busy} className={buttonClass("primary", "mt-2 w-full disabled:opacity-60")}>{busy ? "Please wait…" : c.cta}</button>
              <p className="pt-2 text-center text-[14px] text-black/70">
                {c.switchText}{" "}
                {mode === "forgot" ? (
                  <button type="button" onClick={() => (setMode("login"), setError(""))} className="font-medium text-primary underline underline-offset-2">{c.switchCta}</button>
                ) : (
                  <Link href={c.switchHref} className="font-medium text-primary underline underline-offset-2">{c.switchCta}</Link>
                )}
              </p>
              <div className="flex items-center gap-3 pt-2 text-[13px] text-black/50">
                <span className="h-px flex-1 bg-line" /> or <span className="h-px flex-1 bg-line" />
              </div>
              <Link href="/shop" className={buttonClass("outline", "w-full")}>Continue as a guest</Link>
            </form>
          )}
        </section>
      </div>
    </article>
  );
}
