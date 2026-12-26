import { createClient, type SupabaseClient } from "@supabase/supabase-js";

// Supabase keeps customer accounts and orders. The two values come from the Supabase
// project (Settings > API) and are set as environment variables on Vercel.
// The anon key is meant to be public: the database rules in supabase/schema.sql protect the data.
const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

export const supabase: SupabaseClient | null = url && key ? createClient(url, key) : null;
export const accountsEnabled = supabase !== null;
