"use client";

import { useState } from "react";
import Link from "next/link";
import { supabase } from "@/lib/supabase";
import { buttonClass } from "@/components/ui/Button";
import Eyebrow from "@/components/ui/Eyebrow";
import Heading from "@/components/ui/Heading";
import { useAccount } from "./useAccount";

const field =
  "w-full rounded-xl border border-line bg-white px-4 py-3 text-[15px] text-black outline-none transition-colors placeholder:text-black/40 focus:border-primary";

// Opened from the reset link in the email. Supabase signs the customer in from the link,
// then they pick a new password here.
export default function ResetPassword() {
  const { session, ready } = useAccount();
  const [state, setState] = useState<"" | "busy" | "done" | "error">("");

  const submit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const password = String(new FormData(e.currentTarget).get("password"));
    setState("busy");
    const { error } = await supabase!.auth.updateUser({ password });
    setState(error ? "error" : "done");
  };

  return (
    <article className="px-4 pb-16 pt-6 lg:px-8 lg:pb-28 lg:pt-10">
      <header className="mx-auto max-w-xl pb-10 pt-8 text-center lg:pb-14 lg:pt-12">
        <Eyebrow className="justify-center">My account</Eyebrow>
        <Heading as="h1" text="New [Password]" className="mt-3 text-[2.5rem] sm:text-[56px] lg:text-[64px]" />
      </header>
      <div className="mx-auto max-w-md rounded-2xl border border-line p-6 sm:p-10">
        {!ready ? (
          <p className="text-center text-[15px] text-black/60">One moment…</p>
        ) : state === "done" ? (
          <div className="text-center">
            <p className="text-[15px] text-black/75">Your password is changed and you&apos;re signed in.</p>
            <Link href="/account" className={buttonClass("primary", "mt-6")}>Go to my account</Link>
          </div>
        ) : !session ? (
          <div className="text-center">
            <p className="text-[15px] text-black/75">This link has expired or was already used. Ask for a new one from the sign-in page.</p>
            <Link href="/account" className={buttonClass("primary", "mt-6")}>Back to sign in</Link>
          </div>
        ) : (
          <form onSubmit={submit} className="space-y-4">
            <label htmlFor="n-pass" className="mb-1.5 block text-[14px] font-medium">New password</label>
            <input id="n-pass" name="password" type="password" required minLength={8} autoComplete="new-password" placeholder="At least 8 characters" className={field} />
            {state === "error" && <p className="text-[14px] text-primary">Couldn&apos;t change it. Try a different password.</p>}
            <button type="submit" disabled={state === "busy"} className={buttonClass("primary", "w-full disabled:opacity-60")}>
              {state === "busy" ? "Saving…" : "Save new password"}
            </button>
          </form>
        )}
      </div>
    </article>
  );
}
