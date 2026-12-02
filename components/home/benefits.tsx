import { BadgeCheck, Gift, RefreshCw, Truck } from 'lucide-react'

const benefits = [
  { icon: Truck, title: 'Free Shipping', description: 'On all orders over $50' },
  { icon: BadgeCheck, title: '100% Authentic', description: 'Sourced from official brand' },
  { icon: Gift, title: 'Free Samples', description: 'Two deluxe mini per order' },
  { icon: RefreshCw, title: '30 Days Returns', description: 'Easy, hassle-free refunds' },
]

export function Benefits() {
  return (
    <section aria-label="Shopping benefits" className="border-b bg-background">
      <div className="mx-auto grid max-w-7xl grid-cols-2 gap-5 px-4 py-8 md:grid-cols-4 md:gap-8 md:px-6 md:py-10">
        {benefits.map(({ icon: Icon, title, description }) => (
          <div key={title} className="flex items-center gap-3">
            <div className="flex size-11 shrink-0 items-center justify-center rounded-full bg-muted">
              <Icon className="size-5" aria-hidden="true" />
            </div>
            <div>
              <h2 className="text-xs font-semibold uppercase tracking-[0.12em] md:text-sm">{title}</h2>
              <p className="mt-1 text-xs leading-relaxed text-muted-foreground md:text-sm">{description}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
