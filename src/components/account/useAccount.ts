"use client";

import { useEffect, useState } from "react";
import type { Session } from "@supabase/supabase-js";
import { supabase } from "@/lib/supabase";

export type AccountProfile = { name: string; phone: string; district: string; address: string };

// The signed-in customer (if any) and their saved profile.
// ready = false until we know whether someone is signed in.
export function useAccount() {
  const [session, setSession] = useState<Session | null>(null);
  const [profile, setProfile] = useState<AccountProfile | null>(null);
  const [ready, setReady] = useState(!supabase);

  useEffect(() => {
    if (!supabase) return;
    const load = async (s: Session | null) => {
      setSession(s);
      if (s) {
        const { data } = await supabase!.from("profiles").select("name, phone, district, address").eq("id", s.user.id).maybeSingle();
        setProfile(data ?? { name: "", phone: "", district: "", address: "" });
      } else setProfile(null);
      setReady(true);
    };
    // Fires once on load (INITIAL_SESSION) and on every sign in / sign out.
    // Supabase asks not to call it from inside this callback directly, hence the timeout.
    const { data: sub } = supabase.auth.onAuthStateChange((_e, s) => {
      setTimeout(() => load(s), 0);
    });
    return () => sub.subscription.unsubscribe();
  }, []);

  return { session, profile, setProfile, ready, signedIn: !!session };
}
