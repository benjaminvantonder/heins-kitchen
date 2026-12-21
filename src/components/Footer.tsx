import { Link } from 'react-router-dom'
import { Clock, Mail, MapPin, Phone } from 'lucide-react'
import Logo from './Logo'
import { CONTACT_EMAIL, PHONE_HEIN, PHONE_TANYA } from '../lib/format'

const exploreLinks = [
  { label: 'Home', to: '/' },
  { label: 'Our Products', to: '/shop' },
  { label: 'Our Story', to: '/our-story' },
  { label: 'Contact Us', to: '/contact' },
]

const helpLinks = [
  { label: 'Frequently Asked Questions', to: '/#faq' },
  { label: 'Search Products', to: '/search' },
  { label: 'Your Cart', to: '/cart' },
]

export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="site-footer">
      <div className="site-footer__glow" aria-hidden="true" />
      <div className="container">
        <div className="site-footer__top">
          <div className="site-footer__brand">
            <div className="site-footer__logo-tile">
              <Logo className="logo--footer" />
            </div>
            <p className="site-footer__blurb">
              Handmade traditional South African fudge, crafted in small batches from our family
              recipe since 1997 and delivered to your door.
            </p>
            <p className="site-footer__script">Traditional Fudge. Family Recipe.</p>
          </div>

          <div className="site-footer__col">
            <h2 className="site-footer__heading">Explore</h2>
            <ul className="site-footer__links">
              {exploreLinks.map((link) => (
                <li key={link.to}>
                  <Link to={link.to} className="site-footer__link">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="site-footer__col">
            <h2 className="site-footer__heading">Help</h2>
            <ul className="site-footer__links">
              {helpLinks.map((link) => (
                <li key={link.to}>
                  <Link to={link.to} className="site-footer__link">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="site-footer__col site-footer__col--contact">
            <h2 className="site-footer__heading">Get in Touch</h2>
            <ul className="site-footer__contact">
              <li>
                <Mail size={17} aria-hidden="true" />
                <a href={`mailto:${CONTACT_EMAIL}`} className="site-footer__link">
                  {CONTACT_EMAIL}
                </a>
              </li>
              <li>
                <Phone size={17} aria-hidden="true" />
                <span>
                  <a href={`tel:${PHONE_HEIN}`} className="site-footer__link">
                    +27 (0) 82 409 3020
                  </a>
                  <span className="site-footer__contact-note">Hein</span>
                </span>
              </li>
              <li>
                <Phone size={17} aria-hidden="true" />
                <span>
                  <a href={`tel:${PHONE_TANYA}`} className="site-footer__link">
                    +27 (0) 72 621 4748
                  </a>
                  <span className="site-footer__contact-note">Tanya</span>
                </span>
              </li>
              <li>
                <Clock size={17} aria-hidden="true" />
                <span>Mon – Fri: 8:00 AM – 6:00 PM</span>
              </li>
              <li>
                <MapPin size={17} aria-hidden="true" />
                <span>Courier delivery nationwide across South Africa — door or locker.</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="site-footer__bottom">
          <p>
            © {year} Hein’s Kitchen. All rights reserved.
          </p>
          <p className="site-footer__bottom-note">
            Handmade in South Africa <span aria-hidden="true">·</span> Family owned since 1997
          </p>
        </div>
      </div>
    </footer>
  )
}
