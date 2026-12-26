import { createClient } from "@supabase/supabase-js";

import type { Database } from "./types";

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabasePublishableKey = import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY;

if (!supabaseUrl || !supabasePublishableKey) {
  throw new Error(
    "Missing VITE_SUPABASE_URL or VITE_SUPABASE_PUBLISHABLE_KEY. Set both in .env and in the hosting provider's environment variables.",
  );
}

// The app's only Supabase client. Import it from here instead of creating another.
export const supabase = createClient<Database>(supabaseUrl, supabasePublishableKey);
