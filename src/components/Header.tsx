import { useEffect, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { ChevronRight, Mail, Menu, Phone, Search, ShoppingCart, X } from 'lucide-react'
import Logo from './Logo'
import { useCart } from '../context/CartContext'
import { useUI } from '../context/UIContext'
import { useLockBodyScroll } from '../lib/hooks'
import { CONTACT_EMAIL, PHONE_HEIN, PHONE_TANYA } from '../lib/format'

const NAV_LINKS = [
  { label: 'Home', to: '/' },
  { label: 'Shop', to: '/shop' },
  { label: 'Our Story', to: '/our-story' },
  { label: 'Contact', to: '/contact' },
]

export default function Header() {
  const { itemCount } = useCart()
  const { menuOpen, toggleMenu, closeMenu, openSearch } = useUI()
  const [scrolled, setScrolled] = useState(false)
  const location = useLocation()

  useLockBodyScroll(menuOpen)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    closeMenu()
  }, [location.pathname, closeMenu])

  useEffect(() => {
    if (!menuOpen) return
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') closeMenu()
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [menuOpen, closeMenu])

  return (
    <header className={`site-header ${scrolled ? 'is-scrolled' : ''}`}>
      <div className="container site-header__inner">
        <Logo onClick={closeMenu} />

        <nav className="main-nav" aria-label="Primary navigation">
          <ul className="main-nav__list">
            {NAV_LINKS.map((link) => (
              <li key={link.to}>
                <NavLink
                  to={link.to}
                  end={link.to === '/'}
                  className={({ isActive }) => `nav-link ${isActive ? 'is-active' : ''}`}
                >
                  {link.label}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>

        <div className="header-actions">
          <button
            type="button"
            className="icon-btn"
            onClick={openSearch}
            aria-label="Search products"
          >
            <Search size={21} strokeWidth={1.8} aria-hidden="true" />
          </button>
          <Link
            to="/cart"
            className="icon-btn cart-link"
            aria-label={`View cart, ${itemCount} ${itemCount === 1 ? 'item' : 'items'}`}
            onClick={closeMenu}
          >
            <ShoppingCart size={22} strokeWidth={1.8} aria-hidden="true" />
            {itemCount > 0 && (
              <span className="cart-count" aria-hidden="true">
                {itemCount > 99 ? '99+' : itemCount}
              </span>
            )}
          </Link>
          <button
            type="button"
            className="icon-btn menu-toggle"
            onClick={toggleMenu}
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
          >
            {menuOpen ? (
              <X size={24} strokeWidth={1.8} aria-hidden="true" />
            ) : (
              <Menu size={24} strokeWidth={1.8} aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {menuOpen && (
        <div
          id="mobile-menu"
          className="mobile-menu"
          role="dialog"
          aria-modal="true"
          aria-label="Site menu"
        >
          <div className="mobile-menu__bar">
            <Logo onClick={closeMenu} />
            <button
              type="button"
              className="icon-btn mobile-menu__close"
              onClick={closeMenu}
              aria-label="Close menu"
            >
              <X size={26} strokeWidth={1.8} aria-hidden="true" />
            </button>
          </div>

          <div className="mobile-menu__body">
            <nav aria-label="Mobile navigation">
              <ul className="mobile-menu__list">
                {NAV_LINKS.map((link, index) => (
                  <li key={link.to}>
                    <NavLink
                      to={link.to}
                      end={link.to === '/'}
                      className={({ isActive }) =>
                        `mobile-menu__link ${isActive ? 'is-active' : ''}`
                      }
                      onClick={closeMenu}
                    >
                      <span className="mobile-menu__num" aria-hidden="true">
                        0{index + 1}
                      </span>
                      <span className="mobile-menu__label">{link.label}</span>
                      <ChevronRight
                        size={22}
                        strokeWidth={1.6}
                        className="mobile-menu__chevron"
                        aria-hidden="true"
                      />
                    </NavLink>
                  </li>
                ))}
              </ul>
            </nav>

            <div className="mobile-menu__contact">
              <p className="script mobile-menu__contact-title">We’d love to hear from you</p>
              <a href={`mailto:${CONTACT_EMAIL}`} className="mobile-menu__contact-row">
                <Mail size={17} aria-hidden="true" />
                <span>{CONTACT_EMAIL}</span>
              </a>
              <a href={`tel:${PHONE_HEIN}`} className="mobile-menu__contact-row">
                <Phone size={17} aria-hidden="true" />
                <span>+27 (0) 82 409 3020</span>
              </a>
              <a href={`tel:${PHONE_TANYA}`} className="mobile-menu__contact-row">
                <Phone size={17} aria-hidden="true" />
                <span>+27 (0) 72 621 4748</span>
              </a>
            </div>

            <Link
              to="/shop"
              className="btn btn-primary btn-lg btn-block mobile-menu__cta"
              onClick={closeMenu}
            >
              Shop Fudge <ChevronRight size={17} aria-hidden="true" />
            </Link>
          </div>
        </div>
      )}
    </header>
  )
}
