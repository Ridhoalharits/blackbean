import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'
import { Separator } from '@/components/ui/separator'

type Product = { name: string; desc: string; detail: string; price: string }

const beans: Product[] = [
  { name: 'Gayo Aceh', desc: 'Dark chocolate, cedar, low acidity.', detail: '250g · Medium roast', price: 'Rp 120.000' },
  { name: 'Toraja Sapan', desc: 'Brown sugar, spice, full body.', detail: '250g · Medium roast', price: 'Rp 135.000' },
  { name: 'Flores Bajawa', desc: 'Cocoa, orange peel, clean finish.', detail: '250g · Light roast', price: 'Rp 130.000' },
  { name: 'House Blend', desc: 'Our everyday espresso. Balanced and sweet.', detail: '500g · Medium roast', price: 'Rp 190.000' },
]

const merch: Product[] = [
  { name: 'Black Mug', desc: 'Matte ceramic, 350ml.', detail: 'Ceramic', price: 'Rp 95.000' },
  { name: 'Tote Bag', desc: 'Heavy canvas, black print on white.', detail: 'Cotton canvas', price: 'Rp 85.000' },
  { name: 'T-Shirt', desc: 'Plain black tee, small logo on the chest.', detail: 'S · M · L · XL', price: 'Rp 150.000' },
  { name: 'Tumbler', desc: 'Keeps coffee hot for six hours.', detail: 'Stainless, 500ml', price: 'Rp 175.000' },
]

function ProductGrid({ items }: { items: Product[] }) {
  return (
    <div className="mt-8 grid gap-4 sm:grid-cols-2">
      {items.map((p) => (
        <Card key={p.name} className="rounded-none shadow-none">
          <CardHeader>
            <Badge variant="outline" className="rounded-none">
              {p.detail}
            </Badge>
            <CardTitle className="mt-2">{p.name}</CardTitle>
            <CardDescription>{p.desc}</CardDescription>
          </CardHeader>
          <CardContent className="text-sm font-medium">{p.price}</CardContent>
          <CardFooter>
            <Button variant="outline" className="w-full rounded-none">
              Add to cart
            </Button>
          </CardFooter>
        </Card>
      ))}
    </div>
  )
}

export default function Shop() {
  return (
    <main className="mx-auto max-w-3xl px-6">
      <section className="py-24">
        <p className="text-sm text-muted-foreground">Shop</p>
        <h1 className="mt-6 text-5xl font-semibold tracking-tight">
          Take it home.
        </h1>
        <p className="mt-6 max-w-md text-muted-foreground">
          The same beans we brew in the shop, roasted every Monday. Plus a few
          simple things to drink them from.
        </p>
      </section>

      <Separator />

      <section className="py-16">
        <h2 className="text-2xl font-semibold tracking-tight">Beans</h2>
        <ProductGrid items={beans} />
      </section>

      <Separator />

      <section className="py-16">
        <h2 className="text-2xl font-semibold tracking-tight">Merch</h2>
        <ProductGrid items={merch} />
      </section>
    </main>
  )
}
