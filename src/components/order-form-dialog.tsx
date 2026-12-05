import { useState } from "react"

import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import {
  DRINK_SIZES,
  ORDER_STATUSES,
  type DrinkSize,
  type Order,
  type OrderInput,
  type OrderStatus,
} from "@/types/order"

const emptyForm: OrderInput = {
  customer: "",
  drink: "",
  size: "medium",
  quantity: 1,
  price: 0,
  status: "pending",
  notes: null,
}

const capitalize = (s: string) => s.charAt(0).toUpperCase() + s.slice(1)

type Props = {
  open: boolean
  onOpenChange: (open: boolean) => void
  order?: Order // given = edit mode, empty = add mode
  onSubmit: (values: OrderInput) => void
}

export function OrderFormDialog({ open, onOpenChange, order, onSubmit }: Props) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md">
        {/* key resets the form state every time the dialog opens for another order */}
        {open && (
          <OrderForm
            key={order?.order_id ?? "new"}
            order={order}
            onCancel={() => onOpenChange(false)}
            onSubmit={onSubmit}
          />
        )}
      </DialogContent>
    </Dialog>
  )
}

function OrderForm({
  order,
  onCancel,
  onSubmit,
}: {
  order?: Order
  onCancel: () => void
  onSubmit: (values: OrderInput) => void
}) {
  const [form, setForm] = useState<OrderInput>(() => {
    if (!order) return emptyForm
    const { order_id: _id, time: _time, ...rest } = order
    return rest
  })

  const isEdit = Boolean(order)
  const isValid =
    form.customer.trim() !== "" &&
    form.drink.trim() !== "" &&
    form.quantity > 0 &&
    form.price >= 0

  function update<K extends keyof OrderInput>(key: K, value: OrderInput[K]) {
    setForm((prev) => ({ ...prev, [key]: value }))
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    if (!isValid) return
    onSubmit({
      ...form,
      customer: form.customer.trim(),
      drink: form.drink.trim(),
      notes: form.notes?.trim() ? form.notes.trim() : null,
    })
  }

  return (
    <form onSubmit={handleSubmit} className="grid gap-4">
      <DialogHeader>
        <DialogTitle>{isEdit ? `Edit order #${order!.order_id}` : "New order"}</DialogTitle>
        <DialogDescription>
          {isEdit ? "Change the order details or its status." : "Fill in the order details. New orders start as pending."}
        </DialogDescription>
      </DialogHeader>

      <div className="grid gap-2">
        <Label htmlFor="customer">Customer name</Label>
        <Input
          id="customer"
          value={form.customer}
          onChange={(e) => update("customer", e.target.value)}
          placeholder="e.g. Andi"
          autoFocus
        />
      </div>

      <div className="grid gap-2">
        <Label htmlFor="drink">Drink</Label>
        <Input
          id="drink"
          value={form.drink}
          onChange={(e) => update("drink", e.target.value)}
          placeholder="e.g. Caffe Latte"
        />
      </div>

      <div className="grid grid-cols-3 gap-3">
        <div className="grid gap-2">
          <Label>Size</Label>
          <Select
            value={form.size}
            onValueChange={(v) => v && update("size", v as DrinkSize)}
            items={DRINK_SIZES.map((s) => ({ value: s, label: capitalize(s) }))}
          >
            <SelectTrigger className="w-full">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {DRINK_SIZES.map((s) => (
                <SelectItem key={s} value={s}>
                  {capitalize(s)}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
        <div className="grid gap-2">
          <Label htmlFor="quantity">Qty</Label>
          <Input
            id="quantity"
            type="number"
            min={1}
            value={form.quantity}
            onChange={(e) => update("quantity", Number(e.target.value))}
          />
        </div>
        <div className="grid gap-2">
          <Label htmlFor="price">Price / cup</Label>
          <Input
            id="price"
            type="number"
            min={0}
            step={1000}
            value={form.price}
            onChange={(e) => update("price", Number(e.target.value))}
          />
        </div>
      </div>

      {/* New orders always start as "pending"; status can only be changed when editing */}
      {isEdit && (
      <div className="grid gap-2">
        <Label>Status</Label>
        <Select
          value={form.status}
          onValueChange={(v) => v && update("status", v as OrderStatus)}
          items={ORDER_STATUSES.map((s) => ({ value: s, label: capitalize(s) }))}
        >
          <SelectTrigger className="w-full">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            {ORDER_STATUSES.map((s) => (
              <SelectItem key={s} value={s}>
                {capitalize(s)}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>
      )}

      <div className="grid gap-2">
        <Label htmlFor="notes">Notes (optional)</Label>
        <Input
          id="notes"
          value={form.notes ?? ""}
          onChange={(e) => update("notes", e.target.value)}
          placeholder="e.g. Less sugar"
        />
      </div>

      <DialogFooter>
        <Button type="button" variant="outline" onClick={onCancel}>
          Cancel
        </Button>
        <Button type="submit" disabled={!isValid}>
          {isEdit ? "Save changes" : "Add order"}
        </Button>
      </DialogFooter>
    </form>
  )
}
