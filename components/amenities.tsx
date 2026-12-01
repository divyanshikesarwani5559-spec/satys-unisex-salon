import { Accessibility, CreditCard, Snowflake, Wifi } from 'lucide-react'

const AMENITIES = [
  { icon: Snowflake, title: 'AC Premium Lounge', desc: 'Climate-controlled comfort while you wait.' },
  { icon: Wifi, title: 'High-Speed Wi-Fi', desc: 'Complimentary fast internet throughout.' },
  { icon: CreditCard, title: 'UPI / GPay / Cards', desc: 'Every payment method — cashless & easy.' },
  { icon: Accessibility, title: 'Accessible Seating', desc: 'Wheelchair-friendly access for all.' },
]

export function Amenities() {
  return (
    <section aria-label="Amenities" className="border-y border-border bg-card/40 py-20">
      <ul className="mx-auto grid max-w-7xl grid-cols-2 gap-x-6 gap-y-12 px-5 md:grid-cols-4 md:px-8">
        {AMENITIES.map(({ icon: Icon, title, desc }) => (
          <li key={title} className="flex flex-col items-center text-center">
            <span className="flex size-12 items-center justify-center rounded-full border border-gold/30 text-gold">
              <Icon className="size-5" aria-hidden="true" />
            </span>
            <h3 className="mt-5 font-serif text-lg md:text-xl">{title}</h3>
            <p className="mt-2 max-w-[14rem] text-xs leading-relaxed text-muted-foreground md:text-sm">{desc}</p>
          </li>
        ))}
      </ul>
    </section>
  )
}
