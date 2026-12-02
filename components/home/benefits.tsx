import { BadgeCheck, Gift, RefreshCw, Truck } from 'lucide-react'

const benefits = [
  { icon: Truck, title: 'Free Shipping', description: 'On all orders over $50' },
  { icon: BadgeCheck, title: '100% Authentic', description: 'Sourced from official brand' },
  { icon: Gift, title: 'Free Samples', description: 'Two deluxe mini per order' },
  { icon: RefreshCw, title: '30 Days Returns', description: 'Easy, hassle-free refunds' },
]

export function Benefits() {
  return (
    <section aria-label="Shopping benefits" className="border-b border-[#e9e0d4] bg-[#fbf8f3]">
      <div className="mx-auto grid max-w-7xl grid-cols-2 gap-x-5 gap-y-7 px-4 py-8 sm:grid-cols-2 md:grid-cols-4 md:gap-8 md:px-6 md:py-10">
        {benefits.map(({ icon: Icon, title, description }, index) => (
          <div key={title} className="glow-rise flex items-center gap-3" style={{ animationDelay: `${index * 90}ms` }}>
            <div className="flex size-11 shrink-0 items-center justify-center rounded-full border border-[#dfd1bd] bg-[#eee5d8] text-[#a58c6c] shadow-sm transition duration-300 hover:-translate-y-1 hover:bg-[#e5d8c6]">
              <Icon className="size-5" strokeWidth={1.7} aria-hidden="true" />
            </div>
            <div className="min-w-0">
              <h2 className="text-[10px] font-semibold uppercase tracking-[0.11em] text-[#39332c] sm:text-xs md:text-sm">{title}</h2>
              <p className="mt-1 text-[11px] leading-relaxed text-[#81776b] sm:text-xs md:text-sm">{description}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
