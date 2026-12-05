import { Badge } from '@/components/ui/badge'
import { buttonVariants } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Separator } from '@/components/ui/separator'

const menu = [
  { name: 'Espresso', desc: 'Short, strong, simple.', price: '25k' },
  { name: 'Americano', desc: 'Espresso and hot water.', price: '28k' },
  { name: 'Cappuccino', desc: 'Espresso, milk, foam.', price: '32k' },
  { name: 'Latte', desc: 'Espresso with steamed milk.', price: '34k' },
  { name: 'Cold Brew', desc: 'Steeped for 18 hours.', price: '35k' },
  { name: 'Black Tea', desc: 'For the non-coffee people.', price: '22k' },
]

const hours = [
  { day: 'Monday – Friday', time: '07:00 – 21:00' },
  { day: 'Saturday', time: '08:00 – 22:00' },
  { day: 'Sunday', time: '08:00 – 18:00' },
]

export default function Home() {
  return (
  <main className="mx-auto max-w-3xl px-6">
    <section className="py-24">
      <Badge variant="outline">Open today</Badge>
      <h1 className="mt-6 text-5xl font-semibold tracking-tight">
        Good coffee.
        <br />
        Nothing else.
      </h1>
      <p className="mt-6 max-w-md text-muted-foreground">
        A small coffee shop that does one thing well. No syrups, no
        gimmicks. Just beans, water, and time.
      </p>
      <div className="mt-8 flex gap-3">
        <a href="#menu" className={buttonVariants()}>
          See the menu
        </a>
        <a href="#visit" className={buttonVariants({ variant: 'outline' })}>
          Find us
        </a>
      </div>
    </section>

    <Separator />

    <section id="menu" className="py-16">
      <h2 className="text-2xl font-semibold tracking-tight">Menu</h2>
      <div className="mt-8 grid gap-4 sm:grid-cols-2">
        {menu.map((item) => (
          <Card key={item.name} className="rounded-none shadow-none">
            <CardHeader className="flex flex-row items-baseline justify-between">
              <CardTitle>{item.name}</CardTitle>
              <span className="text-sm">{item.price}</span>
            </CardHeader>
            <CardContent className="text-sm text-muted-foreground">
              {item.desc}
            </CardContent>
          </Card>
        ))}
      </div>
    </section>

    <Separator />

    <section id="hours" className="py-16">
      <h2 className="text-2xl font-semibold tracking-tight">Hours</h2>
      <dl className="mt-8">
        {hours.map((h, i) => (
          <div key={h.day}>
            {i > 0 && <Separator />}
            <div className="flex justify-between py-3 text-sm">
              <dt>{h.day}</dt>
              <dd className="text-muted-foreground">{h.time}</dd>
            </div>
          </div>
        ))}
      </dl>
    </section>

    <Separator />

    <section id="visit" className="py-16">
      <h2 className="text-2xl font-semibold tracking-tight">Visit</h2>
      <p className="mt-8 text-sm">Jl. Kopi Hitam No. 12, Jakarta</p>
      <p className="mt-1 text-sm text-muted-foreground">
        hello@blackbean.coffee
      </p>
    </section>
  </main>
  )
}
