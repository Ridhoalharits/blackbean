import { Separator } from '@/components/ui/separator'

const principles = [
  {
    title: 'Less, but better.',
    text: 'Six drinks on the menu. We would rather make a few things properly than many things halfway.',
  },
  {
    title: 'Know the source.',
    text: 'We buy directly from small farms in Aceh, Toraja, and Flores. We know the farmers by name and pay them fairly.',
  },
  {
    title: 'Roast for taste, not for show.',
    text: 'Light to medium roasts that let the bean speak. No flavoring, no masking.',
  },
  {
    title: 'Slow is fine.',
    text: 'Good coffee takes a few minutes. Sit down, put the phone away, and wait with us.',
  },
]

export default function About() {
  return (
    <main className="mx-auto max-w-3xl px-6">
      <section className="py-24">
        <p className="text-sm text-muted-foreground">About us</p>
        <h1 className="mt-6 text-5xl font-semibold tracking-tight">
          Black and white,
          <br />
          on purpose.
        </h1>
        <p className="mt-6 max-w-md text-muted-foreground">
          Black Bean started in 2019 as a single espresso machine in a rented
          corner. The idea was simple: strip coffee back to what matters, and
          leave the rest out.
        </p>
      </section>

      <Separator />

      <section className="py-16">
        <h2 className="text-2xl font-semibold tracking-tight">Our philosophy</h2>
        <ol className="mt-8">
          {principles.map((p, i) => (
            <li key={p.title}>
              {i > 0 && <Separator />}
              <div className="grid gap-2 py-6 sm:grid-cols-[3rem_1fr]">
                <span className="text-sm text-muted-foreground">0{i + 1}</span>
                <div>
                  <h3 className="font-medium">{p.title}</h3>
                  <p className="mt-1 text-sm text-muted-foreground">{p.text}</p>
                </div>
              </div>
            </li>
          ))}
        </ol>
      </section>
    </main>
  )
}
