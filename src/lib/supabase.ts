import { createClient } from "@supabase/supabase-js"

const url = import.meta.env.VITE_SUPABASE_URL
const key = import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY

if (!url || !key) {
  throw new Error(
    "Missing VITE_SUPABASE_URL or VITE_SUPABASE_PUBLISHABLE_KEY. Add them to .env.local and restart `npm run dev`."
  )
}

export const supabase = createClient(url, key)

// The table name in Supabase (https://<project>.supabase.co/rest/v1/order)
export const ORDERS_TABLE = "order"
