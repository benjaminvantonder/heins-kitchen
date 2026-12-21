import { Heart, Leaf, Truck, Users } from 'lucide-react'

const items = [
  { icon: Heart, lineOne: 'Handmade', lineTwo: 'with love' },
  { icon: Leaf, lineOne: 'Premium', lineTwo: 'ingredients' },
  { icon: Users, lineOne: 'Family', lineTwo: 'tradition' },
  { icon: Truck, lineOne: 'Nationwide', lineTwo: 'delivery' },
]

export default function TrustBar() {
  return (
    <section className="trust-bar" aria-label="Why choose Hein’s Kitchen">
      <ul className="container trust-bar__list">
        {items.map(({ icon: Icon, lineOne, lineTwo }) => (
          <li key={lineOne} className="trust-bar__item">
            <Icon size={30} strokeWidth={1.5} aria-hidden="true" className="trust-bar__icon" />
            <span className="trust-bar__text">
              <span className="trust-bar__line">{lineOne}</span>
              <span className="trust-bar__line trust-bar__line--muted">{lineTwo}</span>
            </span>
          </li>
        ))}
      </ul>
    </section>
  )
}
