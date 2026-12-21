import { Link } from 'react-router-dom'
import {
  ChevronLeft,
  ChevronRight,
  LockKeyhole,
  ShoppingBag,
  X,
} from 'lucide-react'
import PageBanner from '../components/PageBanner'
import QuantityStepper from '../components/QuantityStepper'
import { useCart } from '../context/CartContext'
import { DELIVERY_FEE, FREE_DELIVERY_THRESHOLD } from '../data/products'
import { formatRand } from '../lib/format'
import { usePageTitle } from '../lib/hooks'

export default function Cart() {
  usePageTitle('Your Cart')
  const {
    lines,
    subtotal,
    deliveryFee,
    total,
    qualifiesForFreeDelivery,
    freeDeliveryRemaining,
    setQty,
    removeLine,
  } = useCart()

  return (
    <>
      <PageBanner title="Your Cart" />

      <section className="section cart-page" aria-label="Shopping cart">
        <div className="container">
          {lines.length === 0 ? (
            <div className="empty-state">
              <span className="empty-state__icon">
                <ShoppingBag size={34} strokeWidth={1.5} aria-hidden="true" />
              </span>
              <h2>Your cart is feeling a little empty</h2>
              <p>
                Let’s fix that. Explore our handmade fudge boxes and ribboned gift collections —
                all delivered to your door.
              </p>
              <Link to="/shop" className="btn btn-primary">
                Start Shopping <ChevronRight size={16} aria-hidden="true" />
              </Link>
            </div>
          ) : (
            <div className="cart-layout">
              <div className="cart-lines">
                <ul className="cart-items">
                  {lines.map(({ line, product, lineTotal }) => (
                    <li key={line.id} className="cart-item">
                      <Link
                        to={`/product/${product.slug}`}
                        className={`cart-item__media${product.imageMode === 'photo' ? ' cart-item__media--photo' : ''}`}
                        aria-label={`View ${product.name}`}
                      >
                        <img
                          src={product.image}
                          alt={product.imageAlt}
                          width={product.imageMode === 'photo' ? 603 : 625}
                          height={product.imageMode === 'photo' ? 402 : 400}
                          loading="lazy"
                        />
                      </Link>

                      <div className="cart-item__info">
                        <Link to={`/product/${product.slug}`} className="cart-item__name">
                          {product.name}
                        </Link>
                        <p className="cart-item__unit">{formatRand(product.price)} each</p>

                        {line.selections.length > 0 && (
                          <dl className="cart-item__options">
                            {line.selections.map((selection) => (
                              <div key={selection.groupId}>
                                <dt>{selection.groupLabel}:</dt>
                                <dd>
                                  {selection.optionLabel}
                                  {selection.optionNote ? ` ${selection.optionNote}` : ''}
                                </dd>
                              </div>
                            ))}
                          </dl>
                        )}

                        <div className="cart-item__controls">
                          <QuantityStepper
                            value={line.qty}
                            onChange={(next) => setQty(line.id, next)}
                            variant="box"
                            label={`${product.name} quantity`}
                          />
                        </div>
                      </div>

                      <div className="cart-item__subtotal">
                        <span className="cart-item__subtotal-label">Subtotal</span>
                        <span className="cart-item__subtotal-value">{formatRand(lineTotal)}</span>
                      </div>

                      <button
                        type="button"
                        className="cart-item__remove"
                        onClick={() => removeLine(line.id)}
                        aria-label={`Remove ${product.name} from cart`}
                      >
                        <X size={15} strokeWidth={2.6} aria-hidden="true" />
                      </button>
                    </li>
                  ))}
                </ul>

                <Link to="/shop" className="continue-link">
                  <ChevronLeft size={16} aria-hidden="true" /> Continue Shopping
                </Link>
              </div>

              <aside className="cart-summary" aria-label="Cart total">
                <p className="script cart-summary__script">Cart Total</p>

                <dl className="cart-summary__rows">
                  <div>
                    <dt>Subtotal:</dt>
                    <dd>{formatRand(subtotal)}</dd>
                  </div>
                  <div>
                    <dt>Delivery Fee:</dt>
                    <dd className={deliveryFee === 0 ? 'is-free' : undefined}>
                      {deliveryFee === 0 ? 'FREE' : formatRand(deliveryFee)}
                    </dd>
                  </div>
                </dl>

                {qualifiesForFreeDelivery ? (
                  <p className="cart-summary__shipping cart-summary__shipping--success">
                    You’ve unlocked free nationwide delivery.
                  </p>
                ) : (
                  <div className="cart-summary__shipping">
                    <p>
                      Add <strong>{formatRand(freeDeliveryRemaining)}</strong> more to qualify for
                      free delivery.
                    </p>
                    <div className="progress">
                      <span
                        className="progress__bar"
                        style={{
                          width: `${Math.min(100, (subtotal / FREE_DELIVERY_THRESHOLD) * 100)}%`,
                        }}
                      />
                    </div>
                    <p className="cart-summary__shipping-note">
                      Free delivery on orders of {formatRand(FREE_DELIVERY_THRESHOLD)} or more.
                    </p>
                  </div>
                )}

                <div className="cart-summary__total">
                  <span>Total:</span>
                  <span>{formatRand(total)}</span>
                </div>

                <Link to="/checkout" className="btn btn-primary btn-lg btn-block">
                  Proceed to Checkout <ChevronRight size={17} aria-hidden="true" />
                </Link>

                <p className="cart-summary__secure">
                  <LockKeyhole size={13} aria-hidden="true" /> Secure checkout · Flat R
                  {DELIVERY_FEE} courier nationwide
                </p>
              </aside>
            </div>
          )}
        </div>
      </section>
    </>
  )
}
