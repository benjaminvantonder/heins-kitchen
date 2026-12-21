import { useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { ChevronRight, Heart, ShoppingBag, Truck } from 'lucide-react'
import Breadcrumbs from '../components/Breadcrumbs'
import PageBanner from '../components/PageBanner'
import ProductCard from '../components/ProductCard'
import QuantityStepper from '../components/QuantityStepper'
import { useCart, type CartSelection } from '../context/CartContext'
import { useUI } from '../context/UIContext'
import {
  fudgeBoxes,
  getProduct,
  giftBoxes,
  type Product,
} from '../data/products'
import { formatRand } from '../lib/format'
import { usePageTitle } from '../lib/hooks'

function ProductDetail({ product }: { product: Product }) {
  usePageTitle(product.name)
  const isPhoto = product.imageMode === 'photo'
  const { addToCart } = useCart()
  const { openCart } = useUI()
  const navigate = useNavigate()

  const [qty, setQty] = useState(1)
  const [selections, setSelections] = useState<Record<string, string>>(() =>
    Object.fromEntries((product.optionGroups ?? []).map((group) => [group.id, group.defaultOptionId])),
  )

  const chosenSelections: CartSelection[] = (product.optionGroups ?? []).map((group) => {
    const optionId = selections[group.id] ?? group.defaultOptionId
    const option = group.options.find((candidate) => candidate.id === optionId) ?? group.options[0]
    return {
      groupId: group.id,
      groupLabel: group.label,
      optionId: option.id,
      optionLabel: option.label,
      optionNote: option.note,
    }
  })

  const related =
    product.category === 'fudge-boxes'
      ? [...fudgeBoxes.filter((item) => item.slug !== product.slug), giftBoxes[1]]
      : [...giftBoxes.filter((item) => item.slug !== product.slug), fudgeBoxes[0]]

  const handleAdd = () => {
    addToCart(product, qty, chosenSelections)
    openCart()
  }

  const handleBuyNow = () => {
    addToCart(product, qty, chosenSelections)
    navigate('/checkout')
  }

  return (
    <>
      <Breadcrumbs
        items={[{ label: 'Home', to: '/' }, { label: 'Shop', to: '/shop' }, { label: product.name }]}
      />

      <section className="product-main" aria-labelledby="product-title">
        <div className="container product-main__grid">
          <div className="product-main__media">
            <div
              className={`product-media${isPhoto ? ' product-media--photo' : ''}`}
            >
              {!isPhoto && (
                <img
                  className="product-media__splash"
                  src="/images/decor/splash.png"
                  alt=""
                  aria-hidden="true"
                />
              )}
              <img
                src={product.image}
                alt={product.imageAlt}
                width={isPhoto ? 603 : 625}
                height={isPhoto ? 402 : 400}
                className="product-media__img"
                fetchPriority="high"
              />
              {product.badge && <span className="product-media__tag">{product.badge}</span>}
            </div>
          </div>

          <div className="product-main__info">
            <p className="product-info__eyebrow">{product.eyebrow}</p>
            <h1 id="product-title" className="product-info__title">
              {product.name}
            </h1>
            <p className="product-info__price">{formatRand(product.price)}</p>
            <p className="product-info__desc">{product.description}</p>

            {product.includes && (
              <div className="product-includes">
                <p className="product-includes__title">
                  {product.category === 'gift-boxes'
                    ? 'A delicious gift box containing the following:'
                    : 'Inside the box:'}
                </p>
                <ul className="product-includes__list">
                  {product.includes.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            )}

            {product.category === 'fudge-boxes' && (
              <div className="option-group">
                <p className="option-group__label">Select Size</p>
                <div className="option-pills" role="group" aria-label="Select box size">
                  {fudgeBoxes.map((box) => {
                    const isCurrent = box.slug === product.slug
                    return (
                      <Link
                        key={box.slug}
                        to={`/product/${box.slug}`}
                        className={`option-pill ${isCurrent ? 'is-selected' : ''}`}
                        aria-current={isCurrent ? 'page' : undefined}
                      >
                        {box.size} packets
                      </Link>
                    )
                  })}
                </div>
              </div>
            )}

            {product.optionGroups?.map((group) => (
              <div className="option-group" key={group.id}>
                <p className="option-group__label" id={`group-${group.id}`}>
                  {group.label}:
                </p>
                <div
                  className="option-pills"
                  role="group"
                  aria-labelledby={`group-${group.id}`}
                >
                  {group.options.map((option) => {
                    const isSelected = (selections[group.id] ?? group.defaultOptionId) === option.id
                    return (
                      <button
                        key={option.id}
                        type="button"
                        className={`option-pill ${isSelected ? 'is-selected' : ''}`}
                        aria-pressed={isSelected}
                        onClick={() =>
                          setSelections((current) => ({ ...current, [group.id]: option.id }))
                        }
                      >
                        {option.label}
                        {option.note && <span className="option-pill__note">{option.note}</span>}
                      </button>
                    )
                  })}
                </div>
              </div>
            ))}

            <div className="product-info__qty">
              <span className="option-group__label product-info__qty-label">Quantity</span>
              <QuantityStepper value={qty} onChange={setQty} label="Quantity" />
            </div>

            <div className="product-info__actions">
              <button type="button" className="btn btn-primary btn-buy" onClick={handleAdd}>
                Add to Cart <ChevronRight size={16} aria-hidden="true" />
              </button>
              <button type="button" className="btn btn-outline btn-buy" onClick={handleBuyNow}>
                Buy Now <ChevronRight size={16} aria-hidden="true" />
              </button>
            </div>

            <p className="product-info__delivery-note">
              <Truck size={16} aria-hidden="true" />
              Free courier delivery on orders over R750 · Flat R65 below that
            </p>

            <ul className="product-trust">
              <li>
                <Heart size={26} strokeWidth={1.5} aria-hidden="true" />
                <span>
                  Handmade
                  <br />
                  with love
                </span>
              </li>
              <li>
                <Truck size={26} strokeWidth={1.5} aria-hidden="true" />
                <span>
                  Nationwide
                  <br />
                  delivery
                </span>
              </li>
            </ul>
          </div>
        </div>
      </section>

      <section className="section related" aria-labelledby="related-title">
        <div className="container">
          <div className="section-head">
            <div>
              <p className="script section-head__script">You might also love</p>
              <h2 id="related-title" className="section-head__title">
                More Sweet Favourites
              </h2>
            </div>
            <Link to="/shop" className="text-link section-head__link">
              View All Products <ChevronRight size={16} aria-hidden="true" />
            </Link>
          </div>
          <div className="related__grid">
            {related.map((item) => (
              <ProductCard key={item.slug} product={item} />
            ))}
          </div>
        </div>
      </section>
    </>
  )
}

export default function ProductPage() {
  const { slug } = useParams()
  const product = getProduct(slug)

  if (!product) return <ProductNotFound />
  return <ProductDetail key={product.slug} product={product} />
}

function ProductNotFound() {
  usePageTitle('Product Not Found')

  return (
    <>
      <PageBanner title="Product Not Found" />
      <section className="section">
        <div className="container">
          <div className="empty-state">
            <span className="empty-state__icon">
              <ShoppingBag size={34} strokeWidth={1.5} aria-hidden="true" />
            </span>
            <h2>We couldn’t find that product</h2>
            <p>It may have been moved or renamed. Take a look through our full range instead.</p>
            <Link to="/shop" className="btn btn-primary">
              Browse Our Products <ChevronRight size={16} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>
    </>
  )
}
