import { useMemo, useRef, useState, type FormEvent } from 'react'
import { Link } from 'react-router-dom'
import {
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  LockKeyhole,
  MessageCircle,
  ShoppingBag,
} from 'lucide-react'
import PageBanner from '../components/PageBanner'
import { useCart } from '../context/CartContext'
import { formatRand, mailtoLink, whatsappLink } from '../lib/format'
import { usePageTitle } from '../lib/hooks'
import { DELIVERY_FEE, FREE_DELIVERY_THRESHOLD } from '../data/products'

interface CheckoutForm {
  firstName: string
  lastName: string
  email: string
  phone: string
  street: string
  suburb: string
  city: string
  province: string
  postalCode: string
  deliveryMethod: 'door' | 'locker'
  notes: string
}

type FormErrors = Partial<Record<keyof CheckoutForm, string>>

const EMPTY_FORM: CheckoutForm = {
  firstName: '',
  lastName: '',
  email: '',
  phone: '',
  street: '',
  suburb: '',
  city: '',
  province: '',
  postalCode: '',
  deliveryMethod: 'door',
  notes: '',
}

const PROVINCES = [
  'Gauteng',
  'Mpumalanga',
  'Limpopo',
  'North West',
  'Free State',
  'KwaZulu-Natal',
  'Eastern Cape',
  'Western Cape',
  'Northern Cape',
]

function validate(form: CheckoutForm): FormErrors {
  const errors: FormErrors = {}
  if (!form.firstName.trim()) errors.firstName = 'Please enter your first name.'
  if (!form.lastName.trim()) errors.lastName = 'Please enter your last name.'
  if (!form.email.trim()) errors.email = 'Please enter your email address.'
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(form.email.trim()))
    errors.email = 'Please enter a valid email address.'
  const digits = form.phone.replace(/\D/g, '')
  if (!form.phone.trim()) errors.phone = 'Please enter your phone number.'
  else if (digits.length < 9) errors.phone = 'Please enter a valid phone number.'
  if (!form.street.trim()) errors.street = 'Please enter your street address.'
  if (!form.city.trim()) errors.city = 'Please enter your city or town.'
  if (!form.province) errors.province = 'Please select your province.'
  if (!form.postalCode.trim()) errors.postalCode = 'Please enter your postal code.'
  else if (!/^\d{4}$/.test(form.postalCode.trim()))
    errors.postalCode = 'South African postal codes have 4 digits.'
  return errors
}

interface FieldProps {
  id: keyof CheckoutForm
  label: string
  value: string
  onChange: (field: keyof CheckoutForm, value: string) => void
  error?: string
  type?: string
  placeholder?: string
  autoComplete?: string
  inputMode?: 'text' | 'email' | 'tel' | 'numeric'
  className?: string
}

function Field({
  id,
  label,
  value,
  onChange,
  error,
  type = 'text',
  placeholder,
  autoComplete,
  inputMode,
  className = '',
}: FieldProps) {
  return (
    <div className={`field ${error ? 'has-error' : ''} ${className}`.trim()}>
      <label htmlFor={id} className="field__label">
        {label}
      </label>
      <input
        id={id}
        name={id}
        type={type}
        className="field__input"
        value={value}
        onChange={(event) => onChange(id, event.target.value)}
        placeholder={placeholder}
        autoComplete={autoComplete}
        inputMode={inputMode}
        aria-invalid={error ? true : undefined}
        aria-describedby={error ? `${id}-error` : undefined}
      />
      {error && (
        <p className="field__error" id={`${id}-error`}>
          {error}
        </p>
      )}
    </div>
  )
}

export default function Checkout() {
  usePageTitle('Checkout')
  const { lines, subtotal, deliveryFee, total, qualifiesForFreeDelivery } = useCart()
  const [form, setForm] = useState<CheckoutForm>(EMPTY_FORM)
  const [errors, setErrors] = useState<FormErrors>({})
  const [submitted, setSubmitted] = useState<{ whatsappUrl: string; mailtoUrl: string } | null>(
    null,
  )
  const resultRef = useRef<HTMLDivElement>(null)

  const updateField = (field: keyof CheckoutForm, value: string) => {
    setForm((current) => ({ ...current, [field]: value }))
    setErrors((current) => {
      if (!current[field]) return current
      const next = { ...current }
      delete next[field]
      return next
    })
  }

  const orderLines = useMemo(
    () =>
      lines.map(({ line, product, lineTotal }) => {
        const options = line.selections.length
          ? ` (${line.selections.map((selection) => selection.optionLabel).join(', ')})`
          : ''
        return {
          name: `${line.qty} x ${product.name}${options}`,
          lineTotal,
        }
      }),
    [lines],
  )

  if (lines.length === 0) {
    return (
      <>
        <PageBanner title="Checkout" />
        <section className="section">
          <div className="container">
            <div className="empty-state">
              <span className="empty-state__icon">
                <ShoppingBag size={34} strokeWidth={1.5} aria-hidden="true" />
              </span>
              <h2>There’s nothing to check out yet</h2>
              <p>Add a fudge box or gift collection to your cart and come back when you’re ready.</p>
              <Link to="/shop" className="btn btn-primary">
                Browse Our Fudge <ChevronRight size={16} aria-hidden="true" />
              </Link>
            </div>
          </div>
        </section>
      </>
    )
  }

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault()
    const nextErrors = validate(form)
    setErrors(nextErrors)
    if (Object.keys(nextErrors).length > 0) {
      setSubmitted(null)
      window.setTimeout(() => {
        const firstInvalid = document.querySelector<HTMLElement>(
          '.checkout-form .field.has-error input, .checkout-form .field.has-error select, .checkout-form .field.has-error textarea',
        )
        firstInvalid?.scrollIntoView({ behavior: 'smooth', block: 'center' })
        firstInvalid?.focus({ preventScroll: true })
      }, 60)
      return
    }

    const deliveryLabel =
      form.deliveryMethod === 'door' ? 'Courier to my door' : 'Courier to a locker'
    const message = [
      'Hi Hein’s Kitchen! I’d like to place an order.',
      '',
      'My order:',
      ...orderLines.map((item) => `• ${item.name} — ${formatRand(item.lineTotal)}`),
      '',
      `Subtotal: ${formatRand(subtotal)}`,
      `Delivery: ${qualifiesForFreeDelivery ? 'FREE' : formatRand(deliveryFee)}`,
      `Total: ${formatRand(total)}`,
      '',
      'My details:',
      `Name: ${form.firstName.trim()} ${form.lastName.trim()}`,
      `Phone: ${form.phone.trim()}`,
      `Email: ${form.email.trim()}`,
      `Delivery method: ${deliveryLabel}`,
      `Address: ${form.street.trim()}${form.suburb.trim() ? `, ${form.suburb.trim()}` : ''}, ${form.city.trim()}, ${form.province}, ${form.postalCode.trim()}`,
      form.notes.trim() ? `Notes: ${form.notes.trim()}` : '',
      '',
      'Please confirm my order and let me know how to pay. Thank you!',
    ]
      .filter((part, index, array) => !(part === '' && array[index - 1] === ''))
      .join('\n')

    const whatsappUrl = whatsappLink(message)
    const mailUrl = mailtoLink(
      `New order from ${form.firstName.trim()} ${form.lastName.trim()}`,
      message,
    )
    setSubmitted({ whatsappUrl, mailtoUrl: mailUrl })
    window.open(whatsappUrl, '_blank', 'noopener,noreferrer')
    window.setTimeout(() => {
      resultRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }, 80)
  }

  return (
    <>
      <PageBanner title="Checkout" />

      <section className="section checkout" aria-label="Checkout">
        <div className="container">
          <div className="checkout-notice">
            <MessageCircle size={20} aria-hidden="true" />
            <p>
              <strong>Online card payments are launching soon.</strong> Complete your delivery
              details below and send your order to us on WhatsApp or by email — we’ll confirm
              payment and delivery with you personally.
            </p>
          </div>

          <div className="checkout__layout">
            <form className="checkout-form" onSubmit={handleSubmit} noValidate>
              {submitted && (
                <div ref={resultRef} className="checkout-result" role="status">
                  <span className="checkout-result__icon">
                    <CheckCircle2 size={26} aria-hidden="true" />
                  </span>
                  <div>
                    <h3>Your order is ready to send</h3>
                    <p>
                      We’ve opened WhatsApp with your order details. If it didn’t open, tap the
                      button below and our team will confirm availability, payment and delivery
                      with you.
                    </p>
                    <div className="checkout-result__actions">
                      <a
                        className="btn btn-primary"
                        href={submitted.whatsappUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        Send on WhatsApp
                      </a>
                      <a className="btn btn-outline" href={submitted.mailtoUrl}>
                        Send by Email
                      </a>
                    </div>
                  </div>
                </div>
              )}

              <fieldset className="form-section">
                <legend className="form-section__legend">1. Contact Details</legend>
                <div className="form-grid">
                  <Field
                    id="firstName"
                    label="First name"
                    value={form.firstName}
                    onChange={updateField}
                    error={errors.firstName}
                    autoComplete="given-name"
                    placeholder="Jane"
                  />
                  <Field
                    id="lastName"
                    label="Last name"
                    value={form.lastName}
                    onChange={updateField}
                    error={errors.lastName}
                    autoComplete="family-name"
                    placeholder="Smith"
                  />
                  <Field
                    id="email"
                    label="Email address"
                    type="email"
                    value={form.email}
                    onChange={updateField}
                    error={errors.email}
                    autoComplete="email"
                    inputMode="email"
                    placeholder="jane@example.co.za"
                  />
                  <Field
                    id="phone"
                    label="Phone number"
                    type="tel"
                    value={form.phone}
                    onChange={updateField}
                    error={errors.phone}
                    autoComplete="tel"
                    inputMode="tel"
                    placeholder="082 123 4567"
                  />
                </div>
              </fieldset>

              <fieldset className="form-section">
                <legend className="form-section__legend">2. Delivery Address</legend>
                <div className="form-grid">
                  <Field
                    id="street"
                    label="Street address"
                    value={form.street}
                    onChange={updateField}
                    error={errors.street}
                    autoComplete="street-address"
                    placeholder="12 Fudge Lane"
                    className="field--full"
                  />
                  <Field
                    id="suburb"
                    label="Suburb"
                    value={form.suburb}
                    onChange={updateField}
                    autoComplete="address-line2"
                    placeholder="Optional"
                  />
                  <Field
                    id="city"
                    label="City / town"
                    value={form.city}
                    onChange={updateField}
                    error={errors.city}
                    autoComplete="address-level2"
                    placeholder="Johannesburg"
                  />
                  <div className={`field ${errors.province ? 'has-error' : ''}`}>
                    <label htmlFor="province" className="field__label">
                      Province
                    </label>
                    <select
                      id="province"
                      name="province"
                      className="field__input field__select"
                      value={form.province}
                      onChange={(event) => updateField('province', event.target.value)}
                      aria-invalid={errors.province ? true : undefined}
                      aria-describedby={errors.province ? 'province-error' : undefined}
                    >
                      <option value="">Select province</option>
                      {PROVINCES.map((province) => (
                        <option key={province} value={province}>
                          {province}
                        </option>
                      ))}
                    </select>
                    {errors.province && (
                      <p className="field__error" id="province-error">
                        {errors.province}
                      </p>
                    )}
                  </div>
                  <Field
                    id="postalCode"
                    label="Postal code"
                    value={form.postalCode}
                    onChange={updateField}
                    error={errors.postalCode}
                    autoComplete="postal-code"
                    inputMode="numeric"
                    placeholder="2000"
                  />
                </div>

                <div className="delivery-methods">
                  <p className="field__label" id="delivery-method-label">
                    Delivery method
                  </p>
                  <div
                    className="delivery-methods__options"
                    role="radiogroup"
                    aria-labelledby="delivery-method-label"
                  >
                    <label
                      className={`delivery-option ${form.deliveryMethod === 'door' ? 'is-selected' : ''}`}
                    >
                      <input
                        type="radio"
                        name="deliveryMethod"
                        value="door"
                        checked={form.deliveryMethod === 'door'}
                        onChange={() => updateField('deliveryMethod', 'door')}
                      />
                      <span>
                        <strong>Courier to my door</strong>
                        <small>Delivered straight to your address</small>
                      </span>
                    </label>
                    <label
                      className={`delivery-option ${form.deliveryMethod === 'locker' ? 'is-selected' : ''}`}
                    >
                      <input
                        type="radio"
                        name="deliveryMethod"
                        value="locker"
                        checked={form.deliveryMethod === 'locker'}
                        onChange={() => updateField('deliveryMethod', 'locker')}
                      />
                      <span>
                        <strong>Courier to a locker</strong>
                        <small>Collect from a nearby locker</small>
                      </span>
                    </label>
                  </div>
                </div>

                <div className="field">
                  <label htmlFor="notes" className="field__label">
                    Order notes <span className="field__optional">(optional)</span>
                  </label>
                  <textarea
                    id="notes"
                    name="notes"
                    className="field__input field__textarea"
                    rows={3}
                    value={form.notes}
                    onChange={(event) => updateField('notes', event.target.value)}
                    placeholder="Gift message, delivery instructions, corporate order details…"
                  />
                </div>
              </fieldset>

              <div className="checkout-form__submit">
                <button type="submit" className="btn btn-primary btn-lg">
                  Send Order via WhatsApp <ChevronRight size={17} aria-hidden="true" />
                </button>
                <p className="checkout-form__hint">
                  <LockKeyhole size={13} aria-hidden="true" /> No payment is taken now. We’ll
                  confirm your order, payment and delivery with you first.
                </p>
              </div>
            </form>

            <aside className="checkout-summary" aria-label="Order summary">
              <div className="checkout-summary__head">
                <h2>Order Summary</h2>
                <Link to="/cart" className="text-link">
                  Edit cart
                </Link>
              </div>

              <ul className="checkout-summary__items">
                {lines.map(({ line, product, lineTotal }) => (
                  <li key={line.id} className="checkout-item">
                    <span
                      className={`checkout-item__media${product.imageMode === 'photo' ? ' checkout-item__media--photo' : ''}`}
                    >
                      <img src={product.image} alt="" loading="lazy" />
                      <span className="checkout-item__qty" aria-hidden="true">
                        {line.qty}
                      </span>
                    </span>
                    <span className="checkout-item__info">
                      <span className="checkout-item__name">{product.name}</span>
                      {line.selections.length > 0 && (
                        <span className="checkout-item__options">
                          {line.selections.map((selection) => selection.optionLabel).join(' · ')}
                        </span>
                      )}
                    </span>
                    <span className="checkout-item__price">{formatRand(lineTotal)}</span>
                  </li>
                ))}
              </ul>

              <dl className="checkout-summary__totals">
                <div>
                  <dt>Subtotal</dt>
                  <dd>{formatRand(subtotal)}</dd>
                </div>
                <div>
                  <dt>Delivery fee</dt>
                  <dd className={deliveryFee === 0 ? 'is-free' : undefined}>
                    {deliveryFee === 0 ? 'FREE' : formatRand(deliveryFee)}
                  </dd>
                </div>
                <div className="checkout-summary__total">
                  <dt>Total</dt>
                  <dd>{formatRand(total)}</dd>
                </div>
              </dl>

              <p className="checkout-summary__note">
                {qualifiesForFreeDelivery
                  ? 'You’ve unlocked free nationwide courier delivery.'
                  : `Free delivery on orders over ${formatRand(FREE_DELIVERY_THRESHOLD)}. Flat R${DELIVERY_FEE} courier fee applies below that.`}
              </p>

              <Link to="/cart" className="checkout-summary__back">
                <ChevronLeft size={15} aria-hidden="true" /> Back to cart
              </Link>
            </aside>
          </div>
        </div>
      </section>
    </>
  )
}
