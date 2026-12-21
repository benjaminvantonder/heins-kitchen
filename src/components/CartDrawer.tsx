import { useEffect, useRef } from 'react'
import { createPortal } from 'react-dom'
import { Link } from 'react-router-dom'
import { LockKeyhole, ShoppingBag, Trash2, X } from 'lucide-react'
import { useCart } from '../context/CartContext'
import { useUI } from '../context/UIContext'
import { useLockBodyScroll } from '../lib/hooks'
import { formatRand } from '../lib/format'
import QuantityStepper from './QuantityStepper'

export default function CartDrawer() {
  const { cartOpen, closeCart } = useUI()
  const {
    lines,
    itemCount,
    subtotal,
    deliveryFee,
    total,
    qualifiesForFreeDelivery,
    freeDeliveryRemaining,
    setQty,
    removeLine,
  } = useCart()
  const closeButtonRef = useRef<HTMLButtonElement>(null)
  const lastFocusedRef = useRef<HTMLElement | null>(null)

  useLockBodyScroll(cartOpen)

  useEffect(() => {
    if (!cartOpen) return
    lastFocusedRef.current = document.activeElement as HTMLElement | null
    const focusTimer = window.setTimeout(() => closeButtonRef.current?.focus(), 60)
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') closeCart()
    }
    window.addEventListener('keydown', onKeyDown)
    return () => {
      window.clearTimeout(focusTimer)
      window.removeEventListener('keydown', onKeyDown)
      lastFocusedRef.current?.focus?.()
    }
  }, [cartOpen, closeCart])

  if (!cartOpen) return null

  return createPortal(
    <div className="cart-layer">
      <button
        type="button"
        className="cart-layer__backdrop"
        aria-label="Close cart"
        onClick={closeCart}
      />
      <aside className="cart-drawer" role="dialog" aria-modal="true" aria-label="Shopping cart">
        <header className="cart-drawer__header">
          <div>
            <p className="script cart-drawer__script">Your selection</p>
            <h2 className="cart-drawer__title">
              Your Cart{' '}
              <span className="cart-drawer__count">
                ({itemCount} {itemCount === 1 ? 'item' : 'items'})
              </span>
            </h2>
          </div>
          <button
            ref={closeButtonRef}
            type="button"
            className="icon-btn icon-btn--bordered"
            onClick={closeCart}
            aria-label="Close cart"
          >
            <X size={20} aria-hidden="true" />
          </button>
        </header>

        {lines.length === 0 ? (
          <div className="cart-drawer__empty">
            <span className="empty-state__icon">
              <ShoppingBag size={34} strokeWidth={1.5} aria-hidden="true" />
            </span>
            <h3>Your cart is empty</h3>
            <p>Fill it with handmade fudge and a little something sweet.</p>
            <Link to="/shop" className="btn btn-primary" onClick={closeCart}>
              Browse Our Fudge
            </Link>
          </div>
        ) : (
          <>
            <div className="cart-drawer__body">
              {freeDeliveryRemaining > 0 ? (
                <div className="cart-drawer__notice">
                  <p>
                    Add <strong>{formatRand(freeDeliveryRemaining)}</strong> more to unlock free
                    delivery.
                  </p>
                  <div className="progress">
                    <span
                      className="progress__bar"
                      style={{ width: `${Math.min(100, (subtotal / 750) * 100)}%` }}
                    />
                  </div>
                </div>
              ) : (
                <div className="cart-drawer__notice cart-drawer__notice--success">
                  <p>You’ve unlocked free nationwide delivery.</p>
                </div>
              )}

              <ul className="drawer-items">
                {lines.map(({ line, product, lineTotal }) => (
                  <li key={line.id} className="drawer-item">
                    <Link
                      to={`/product/${product.slug}`}
                      className={`drawer-item__media${product.imageMode === 'photo' ? ' drawer-item__media--photo' : ''}`}
                      onClick={closeCart}
                    >
                      <img src={product.image} alt="" loading="lazy" />
                    </Link>
                    <div className="drawer-item__info">
                      <Link
                        to={`/product/${product.slug}`}
                        className="drawer-item__name"
                        onClick={closeCart}
                      >
                        {product.name}
                      </Link>
                      {line.selections.length > 0 && (
                        <p className="drawer-item__options">
                          {line.selections.map((selection) => selection.optionLabel).join(' · ')}
                        </p>
                      )}
                      <div className="drawer-item__row">
                        <QuantityStepper
                          value={line.qty}
                          onChange={(next) => setQty(line.id, next)}
                          variant="box"
                          size="sm"
                          label={`${product.name} quantity`}
                        />
                        <span className="drawer-item__price">{formatRand(lineTotal)}</span>
                      </div>
                    </div>
                    <button
                      type="button"
                      className="drawer-item__remove"
                      onClick={() => removeLine(line.id)}
                      aria-label={`Remove ${product.name} from cart`}
                    >
                      <Trash2 size={16} aria-hidden="true" />
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            <footer className="cart-drawer__footer">
              <dl className="cart-drawer__totals">
                <div>
                  <dt>Subtotal</dt>
                  <dd>{formatRand(subtotal)}</dd>
                </div>
                <div>
                  <dt>Delivery</dt>
                  <dd>{qualifiesForFreeDelivery ? 'FREE' : formatRand(deliveryFee)}</dd>
                </div>
                <div className="cart-drawer__totals-total">
                  <dt>Total</dt>
                  <dd>{formatRand(total)}</dd>
                </div>
              </dl>
              <div className="cart-drawer__actions">
                <Link to="/checkout" className="btn btn-primary btn-block" onClick={closeCart}>
                  Proceed to Checkout
                </Link>
                <Link to="/cart" className="btn btn-outline btn-block" onClick={closeCart}>
                  View Full Cart
                </Link>
              </div>
              <p className="cart-drawer__secure">
                <LockKeyhole size={13} aria-hidden="true" /> Secure checkout · Courier delivery
                nationwide
              </p>
            </footer>
          </>
        )}
      </aside>
    </div>,
    document.body,
  )
}
