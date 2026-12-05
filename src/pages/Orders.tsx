import { useEffect, useState } from "react"
import { PencilIcon, PlusIcon, RefreshCwIcon, Trash2Icon } from "lucide-react"
import { toast } from "sonner"

import { OrderFormDialog } from "@/components/order-form-dialog"
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Checkbox } from "@/components/ui/checkbox"
import { Separator } from "@/components/ui/separator"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { ORDERS_TABLE, supabase } from "@/lib/supabase"
import type { Order, OrderInput, OrderStatus } from "@/types/order"

// Black & white only, like Black Bean: status is shown by badge style, not color.
const statusBadge: Record<
  OrderStatus,
  { variant: "default" | "secondary" | "outline"; className?: string }
> = {
  pending: { variant: "outline" },
  preparing: { variant: "secondary" },
  ready: { variant: "default" },
  completed: { variant: "outline", className: "text-muted-foreground" },
  cancelled: { variant: "outline", className: "text-muted-foreground line-through" },
}

const rupiah = (n: number) =>
  new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    maximumFractionDigits: 0,
  }).format(n)

const time = (iso: string) =>
  new Date(iso).toLocaleTimeString("id-ID", { hour: "2-digit", minute: "2-digit" })

export default function Orders() {
  // ---- Data (from Supabase) ----
  const [orders, setOrders] = useState<Order[]>([])
  const [loading, setLoading] = useState(true)

  // ---- UI state ----
  const [selectedIds, setSelectedIds] = useState<number[]>([])
  const [formOpen, setFormOpen] = useState(false)
  const [editing, setEditing] = useState<Order | undefined>()
  const [confirmDelete, setConfirmDelete] = useState(false)

  const allSelected = orders.length > 0 && selectedIds.length === orders.length
  const someSelected = selectedIds.length > 0 && !allSelected
  const canEdit = selectedIds.length === 1
  const canDelete = selectedIds.length > 0

  function toggleRow(id: number, checked: boolean) {
    setSelectedIds((prev) => (checked ? [...prev, id] : prev.filter((x) => x !== id)))
  }

  function toggleAll(checked: boolean) {
    setSelectedIds(checked ? orders.map((o) => o.order_id) : [])
  }

  // READ
  async function loadOrders() {
    setLoading(true)
    const { data, error } = await supabase
      .from(ORDERS_TABLE)
      .select("*")
      .order("time", { ascending: true })
    setLoading(false)
    if (error) {
      toast.error(`Could not load orders: ${error.message}`)
      return
    }
    setOrders(data)
    // drop selections for rows that no longer exist
    setSelectedIds((prev) => prev.filter((id) => data.some((o) => o.order_id === id)))
  }

  useEffect(() => {
    loadOrders()
  }, [])

  // CREATE
  async function addOrder(values: OrderInput) {
    // New orders always start as pending (the column also defaults to 'pending')
    const { data, error } = await supabase
      .from(ORDERS_TABLE)
      .insert({ ...values, status: "pending" })
      .select()
      .single()
    if (error) {
      toast.error(`Could not add order: ${error.message}`)
      return false
    }
    setOrders((prev) => [...prev, data])
    toast.success(`Order #${data.order_id} added`)
    return true
  }

  // UPDATE
  async function updateOrder(id: number, values: OrderInput) {
    const { data, error } = await supabase
      .from(ORDERS_TABLE)
      .update(values)
      .eq("order_id", id)
      .select()
      .single()
    if (error) {
      toast.error(`Could not update order #${id}: ${error.message}`)
      return false
    }
    setOrders((prev) => prev.map((o) => (o.order_id === id ? data : o)))
    toast.success(`Order #${id} updated`)
    return true
  }

  // DELETE
  async function deleteOrders(ids: number[]) {
    const { error } = await supabase.from(ORDERS_TABLE).delete().in("order_id", ids)
    if (error) {
      toast.error(`Could not delete: ${error.message}`)
      return
    }
    setOrders((prev) => prev.filter((o) => !ids.includes(o.order_id)))
    setSelectedIds([])
    toast.success(`${ids.length} order${ids.length > 1 ? "s" : ""} deleted`)
  }

  function openAdd() {
    setEditing(undefined)
    setFormOpen(true)
  }

  function openEdit() {
    setEditing(orders.find((o) => o.order_id === selectedIds[0]))
    setFormOpen(true)
  }

  async function handleSubmit(values: OrderInput) {
    const ok = editing ? await updateOrder(editing.order_id, values) : await addOrder(values)
    if (ok) setFormOpen(false) // keep the form open on error so nothing typed is lost
  }

  return (
    <>
      <main className="mx-auto max-w-5xl px-6">
        <section className="py-24">
          <p className="text-sm text-muted-foreground">Orders</p>
          <h1 className="mt-6 text-5xl font-semibold tracking-tight">Orders.</h1>
          <p className="mt-6 max-w-md text-muted-foreground">
            Take an order, move it along, clear it out. That&apos;s the whole job.
          </p>
        </section>

        <Separator />

        <section className="py-12">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <h2 className="text-2xl font-semibold tracking-tight">All orders</h2>
              <p className="mt-1 text-sm text-muted-foreground">
                {orders.length} orders
                {selectedIds.length > 0 && ` · ${selectedIds.length} selected`}
              </p>
            </div>
            <div className="flex gap-2">
              <Button variant="outline" disabled={!canEdit} onClick={openEdit}>
                <PencilIcon /> Edit
              </Button>
              <Button
                variant="outline"
                disabled={!canDelete}
                onClick={() => setConfirmDelete(true)}
              >
                <Trash2Icon /> Delete
              </Button>
              <Button variant="outline" disabled={loading} onClick={loadOrders}>
                <RefreshCwIcon /> Refresh
              </Button>
              <Button onClick={openAdd}>
                <PlusIcon /> New order
              </Button>
            </div>
          </div>

          <div className="mt-8 border">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead className="w-10 pl-4">
                    <Checkbox
                      checked={allSelected}
                      indeterminate={someSelected}
                      onCheckedChange={(c) => toggleAll(c)}
                      aria-label="Select all"
                    />
                  </TableHead>
                  <TableHead>#</TableHead>
                  <TableHead>Customer</TableHead>
                  <TableHead>Drink</TableHead>
                  <TableHead className="text-right">Total</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Notes</TableHead>
                  <TableHead className="pr-4 text-right">Time</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {loading || orders.length === 0 ? (
                  <TableRow>
                    <TableCell colSpan={8} className="h-24 text-center text-muted-foreground">
                      {loading ? "Loading orders…" : "No orders yet."}
                    </TableCell>
                  </TableRow>
                ) : (
                  orders.map((order) => {
                    const selected = selectedIds.includes(order.order_id)
                    const badge = statusBadge[order.status]
                    return (
                      <TableRow key={order.order_id} data-state={selected ? "selected" : undefined}>
                        <TableCell className="pl-4">
                          <Checkbox
                            checked={selected}
                            onCheckedChange={(c) => toggleRow(order.order_id, c)}
                            aria-label={`Select order ${order.order_id}`}
                          />
                        </TableCell>
                        <TableCell className="text-muted-foreground">{order.order_id}</TableCell>
                        <TableCell className="font-medium">{order.customer}</TableCell>
                        <TableCell>
                          {order.drink}
                          <span className="block text-xs text-muted-foreground capitalize">
                            {order.quantity} × {order.size}
                          </span>
                        </TableCell>
                        <TableCell className="text-right">
                          {rupiah(order.price * order.quantity)}
                        </TableCell>
                        <TableCell>
                          <Badge variant={badge.variant} className={`capitalize ${badge.className ?? ""}`}>
                            {order.status}
                          </Badge>
                        </TableCell>
                        <TableCell className="text-muted-foreground">{order.notes ?? "—"}</TableCell>
                        <TableCell className="pr-4 text-right text-muted-foreground">
                          {time(order.time)}
                        </TableCell>
                      </TableRow>
                    )
                  })
                )}
              </TableBody>
            </Table>
          </div>
        </section>
      </main>


      <OrderFormDialog
        open={formOpen}
        onOpenChange={setFormOpen}
        order={editing}
        onSubmit={handleSubmit}
      />

      <AlertDialog open={confirmDelete} onOpenChange={setConfirmDelete}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>
              Delete {selectedIds.length} order{selectedIds.length > 1 ? "s" : ""}?
            </AlertDialogTitle>
            <AlertDialogDescription>This cannot be undone.</AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction
              variant="destructive"
              onClick={async () => {
                setConfirmDelete(false)
                await deleteOrders(selectedIds)
              }}
            >
              Delete
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>

    </>
  )
}
