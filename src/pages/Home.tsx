import { Link } from 'react-router-dom'
import { ArrowRight, ChevronRight, Plus } from 'lucide-react'
import ProductCard from '../components/ProductCard'
import TrustBar from '../components/TrustBar'
import { bestSellers } from '../data/products'
import { usePageTitle } from '../lib/hooks'

const faqs = [
  {
    question: 'Where do you deliver?',
    answer:
      'We deliver nationwide across South Africa by courier, straight to your door or to a nearby locker. Whether you’re in Gauteng, the Cape or a small town in Limpopo, we’ll get your fudge to you.',
  },
  {
    question: 'How much is delivery?',
    answer:
      'Courier delivery is a flat R65 on orders under R750. Spend R750 or more and delivery is on us — free, anywhere in South Africa.',
  },
  {
    question: 'How long will my order take?',
    answer:
      'Every box is packed fresh to order. Courier delivery typically takes 2–4 working days after your order is confirmed, and we’ll keep you updated along the way.',
  },
  {
    question: 'How do I pay?',
    answer:
      'Online card payments are launching soon. In the meantime, checkout prepares your complete order and sends it to us on WhatsApp or by email — we’ll confirm payment and delivery with you personally.',
  },
  {
    question: 'Can I order for my company or an event?',
    answer:
      'Absolutely. We love helping with corporate gifts, weddings, markets and bulk orders. Contact Hein directly on +27 (0) 82 409 3020 and we’ll put together something special.',
  },
  {
    question: 'How should I store my fudge?',
    answer:
      'Keep your fudge in a cool, dry place away from direct sunlight. Once opened, store it in an airtight container to keep it fresh, creamy and melt-in-the-mouth.',
  },
]

export default function Home() {
  usePageTitle()

  return (
    <>
      <section className="hero">
        <img
          className="hero__bg"
          src="/images/decor/watercolor.png"
          alt=""
          aria-hidden="true"
          fetchPriority="high"
          decoding="async"
        />
        <div className="hero__veil" aria-hidden="true" />
        <div className="container hero__inner">
          <div className="hero__copy">
            <h1 className="hero__title">
              Traditional
              <br />
              South African
              <br />
              Fudge
            </h1>
            <p className="script hero__since">Since 1997</p>
            <p className="hero__lede">
              Handmade family fudge
              <br />
              {' '}delivered to your door.
            </p>
            <Link to="/shop" className="btn btn-primary hero__cta">
              Shop Fudge <ChevronRight size={17} aria-hidden="true" />
            </Link>
          </div>
        </div>
        <div className="hero__visual">
          <img
            src="/images/hero-cutout.png"
            alt="A kraft gift box tied with an orange ribbon beside wrapped Hein’s Kitchen traditional fudge packets"
            width={673}
            height={288}
            className="hero__img"
            decoding="async"
          />
        </div>
      </section>

      <TrustBar />

      <section className="section bestsellers" aria-labelledby="bestsellers-title">
        <div className="container">
          <div className="section-head">
            <div>
              <p className="script section-head__script">Made with love, loved by many</p>
              <h2 id="bestsellers-title" className="section-head__title">
                Our Best Sellers
              </h2>
            </div>
            <Link to="/shop" className="text-link section-head__link">
              View All Products <ArrowRight size={16} aria-hidden="true" />
            </Link>
          </div>

          <div className="bestsellers__grid">
            {bestSellers.map((product) => (
              <ProductCard key={product.slug} product={product} />
            ))}
            <Link to="/shop" className="shop-all-tile" aria-label="Shop all products">
              <img
                className="shop-all-tile__splash"
                src="/images/decor/splash.png"
                alt=""
                aria-hidden="true"
              />
              <span className="shop-all-tile__label">Shop All</span>
              <ChevronRight size={20} aria-hidden="true" className="shop-all-tile__arrow" />
            </Link>
          </div>
        </div>
      </section>

      <section className="tradition" aria-label="A family tradition since 1997">
        <div className="container tradition__inner">
          <div className="tradition__visual">
            <img
              src="/images/decor/fudge-blocks.png"
              alt="Stacked squares of golden homemade fudge"
              className="tradition__fudge"
              width={450}
              height={131}
              loading="lazy"
              decoding="async"
            />
            <p className="script tradition__script">Since 1997</p>
          </div>

          <div className="tradition__card">
            <img
              className="tradition__card-splash"
              src="/images/decor/splash.png"
              alt=""
              aria-hidden="true"
            />
            <div className="tradition__card-content">
              <h2 className="tradition__title">A Family Tradition Since 1997</h2>
              <p className="tradition__text">
                Hein’s Kitchen started as a family business and has grown into a brand loved for
                its quality products. Almost three decades later, every batch is still handmade in
                small batches using our original family recipe and premium ingredients.
              </p>
              <Link to="/our-story" className="btn btn-outline">
                Read Our Story <ChevronRight size={16} aria-hidden="true" />
              </Link>
            </div>
          </div>

          <div className="tradition__ship">
            <h3 className="tradition__ship-title">We Ship Nationwide</h3>
            <p className="tradition__text">
              We deliver to your door, anywhere in South Africa — by courier to your home or a
              nearby locker. Free delivery on orders over R750.
            </p>
            <Link to="/contact" className="btn btn-outline">
              Contact Us Today <ChevronRight size={16} aria-hidden="true" />
            </Link>
          </div>
        </div>
        <img
          className="tradition__splash"
          src="/images/decor/splash.png"
          alt=""
          aria-hidden="true"
        />
      </section>

      <section id="faq" className="section faq" aria-labelledby="faq-title">
        <div className="container faq__layout">
          <div className="faq__intro">
            <p className="script section-head__script">Good to know</p>
            <h2 id="faq-title" className="section-head__title">
              Frequently Asked Questions
            </h2>
            <p className="faq__lede">
              Everything you need to know about our fudge, gift boxes and getting them to your
              door. Still curious? We’re only a message away.
            </p>
            <Link to="/contact" className="btn btn-outline">
              Ask Us Anything <ChevronRight size={16} aria-hidden="true" />
            </Link>
          </div>

          <div className="faq__list">
            {faqs.map((faq, index) => (
              <details key={faq.question} className="faq__item" open={index === 0}>
                <summary className="faq__question">
                  <span>{faq.question}</span>
                  <span className="faq__icon" aria-hidden="true">
                    <Plus size={18} />
                  </span>
                </summary>
                <p className="faq__answer">{faq.answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
