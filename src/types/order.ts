// One row in the `orders` table.
// Every field here becomes a column in Supabase later.
export const ORDER_STATUSES = [
  "pending",
  "preparing",
  "ready",
  "completed",
  "cancelled",
] as const

export type OrderStatus = (typeof ORDER_STATUSES)[number]

export const DRINK_SIZES = ["small", "medium", "large"] as const

export type DrinkSize = (typeof DRINK_SIZES)[number]

export type Order = {
  order_id: number
  customer: string
  drink: string
  size: DrinkSize
  quantity: number
  price: number // price per cup, in rupiah
  status: OrderStatus
  notes: string | null
  time: string // ISO timestamp
}

// What the form sends: Supabase fills in `order_id` and `time` for us.
export type OrderInput = Omit<Order, "order_id" | "time">
