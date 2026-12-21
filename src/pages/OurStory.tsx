import { Link } from 'react-router-dom'
import { ChefHat, ChevronRight, Heart, Leaf, Truck } from 'lucide-react'
import PageBanner from '../components/PageBanner'
import { usePageTitle } from '../lib/hooks'

const badges = [
  { icon: ChefHat, label: '1997 Family Recipe' },
  { icon: Heart, label: 'Handmade Daily' },
  { icon: Truck, label: 'Nationwide Delivery' },
]

const values = [
  {
    icon: Heart,
    title: 'Made by hand, with love',
    text: 'Every batch is stirred, poured and wrapped in small batches by our family team — never mass produced. That’s what gives Hein’s fudge its creamy, melt-in-the-mouth texture.',
  },
  {
    icon: Leaf,
    title: 'Only premium ingredients',
    text: 'From rich cocoa and creamy butter to Ina Lessing’s farm-kitchen jams and rusks, we choose quality first. No shortcuts, just the good stuff.',
  },
  {
    icon: Truck,
    title: 'From our kitchen to your door',
    text: 'We pack each order fresh and courier it anywhere in South Africa — to your door or a nearby locker. Free delivery on orders over R750.',
  },
]

export default function OurStory() {
  usePageTitle('Our Story')

  return (
    <>
      <PageBanner title="Our Story" />

      <section className="section story-main" aria-label="Our story">
        <div className="container story-main__grid">
          <div className="story-main__visual">
            <div className="story-image">
              <img
                src="/images/story-fudge.png"
                alt="Hein’s Kitchen traditional fudge packets arranged on a marble surface beside a bowl of fudge"
                width={622}
                height={278}
                className="story-image__img"
              />
            </div>
            <div className="story-since">
              <p className="script story-since__script">Since 1997</p>
              <svg
                className="story-since__swoosh"
                viewBox="0 0 170 16"
                fill="none"
                aria-hidden="true"
              >
                <path
                  d="M3 10C38 3 96 1 166 6"
                  stroke="currentColor"
                  strokeWidth="2.4"
                  strokeLinecap="round"
                />
                <path
                  d="M30 15C62 10 104 9 138 12"
                  stroke="currentColor"
                  strokeWidth="1.4"
                  strokeLinecap="round"
                  opacity=".55"
                />
              </svg>
            </div>
          </div>

          <div className="story-main__content">
            <div className="story-card">
              <img
                className="story-card__splash"
                src="/images/decor/splash.png"
                alt=""
                aria-hidden="true"
              />
              <div className="story-card__content">
                <h2 className="story-card__title">A Family Tradition</h2>
                <p>
                  What started as a family recipe in 1997 has grown into a much-loved South
                  African favourite. Every batch of Hein’s Kitchen fudge is still handmade in
                  small batches, with love and premium ingredients — then delivered nationwide to
                  your door.
                </p>
                <p>
                  We are also available in retail stores in Gauteng, Mpumalanga, Limpopo and North
                  West Province. Whether you’re sharing a box with family, sending a gift to
                  someone special or stocking up for the office, you’re tasting almost three
                  decades of family tradition in every bite.
                </p>

                <ul className="story-badges">
                  {badges.map(({ icon: Icon, label }) => (
                    <li key={label} className="story-badges__item">
                      <Icon size={21} strokeWidth={1.6} aria-hidden="true" />
                      <span>{label}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="story-main__actions">
              <Link to="/shop" className="btn btn-primary">
                Shop Fudge <ChevronRight size={16} aria-hidden="true" />
              </Link>
              <Link to="/contact" className="btn btn-outline">
                Contact Us
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="section story-values" aria-labelledby="values-title">
        <div className="container">
          <div className="section-head section-head--center">
            <div>
              <p className="script section-head__script">What we stand for</p>
              <h2 id="values-title" className="section-head__title">
                The Hein’s Kitchen Promise
              </h2>
            </div>
          </div>
          <div className="story-values__grid">
            {values.map((value) => {
              const Icon = value.icon
              return (
                <article key={value.title} className="value-card">
                  <span className="value-card__icon">
                    <Icon size={26} strokeWidth={1.6} aria-hidden="true" />
                  </span>
                  <h3 className="value-card__title">{value.title}</h3>
                  <p className="value-card__text">{value.text}</p>
                </article>
              )
            })}
          </div>
        </div>
      </section>

      <section className="section story-cta-section" aria-label="Shop Hein’s Kitchen">
        <div className="container">
          <div className="cta-band">
            <img
              className="cta-band__splash cta-band__splash--left"
              src="/images/decor/splash.png"
              alt=""
              aria-hidden="true"
            />
            <img
              className="cta-band__splash cta-band__splash--right"
              src="/images/decor/splash.png"
              alt=""
              aria-hidden="true"
            />
            <div className="cta-band__content">
              <p className="script cta-band__script">A taste of tradition</p>
              <h2 className="cta-band__title">Ready to taste the tradition?</h2>
              <p className="cta-band__text">
                Choose a fudge box or one of our ribboned gift collections — handmade in small
                batches and delivered anywhere in South Africa.
              </p>
              <div className="cta-band__actions">
                <Link to="/shop" className="btn btn-primary btn-lg">
                  Shop Fudge <ChevronRight size={17} aria-hidden="true" />
                </Link>
                <Link to="/contact" className="btn btn-outline btn-lg">
                  Contact Us
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
