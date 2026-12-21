import { useMemo } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { ChevronRight, Phone } from 'lucide-react'
import PageBanner from '../components/PageBanner'
import ProductCard from '../components/ProductCard'
import {
  fudgeBoxes,
  giftBoxes,
  products,
  type CategoryId,
  type Product,
} from '../data/products'
import { usePageTitle } from '../lib/hooks'
import { PHONE_HEIN } from '../lib/format'

type FilterValue = 'all' | CategoryId | string

type SortValue = 'featured' | 'price-asc' | 'price-desc' | 'name'

const SORT_OPTIONS: { value: SortValue; label: string }[] = [
  { value: 'featured', label: 'Featured' },
  { value: 'price-asc', label: 'Price: Low to High' },
  { value: 'price-desc', label: 'Price: High to Low' },
  { value: 'name', label: 'Name: A to Z' },
]

function isValidFilter(value: string | null): value is FilterValue {
  if (!value) return false
  return value === 'all' || value === 'fudge-boxes' || value === 'gift-boxes' || products.some((p) => p.slug === value)
}

export default function Shop() {
  usePageTitle('Our Products')
  const [searchParams, setSearchParams] = useSearchParams()
  const rawFilter = searchParams.get('filter')
  const filter: FilterValue = isValidFilter(rawFilter) ? rawFilter : 'all'
  const rawSort = searchParams.get('sort')
  const sort: SortValue = SORT_OPTIONS.some((option) => option.value === rawSort)
    ? (rawSort as SortValue)
    : 'featured'

  const setFilter = (next: FilterValue) => {
    const params = new URLSearchParams(searchParams)
    if (next === 'all') params.delete('filter')
    else params.set('filter', next)
    setSearchParams(params, { preventScrollReset: true })
  }

  const setSort = (next: SortValue) => {
    const params = new URLSearchParams(searchParams)
    if (next === 'featured') params.delete('sort')
    else params.set('sort', next)
    setSearchParams(params, { preventScrollReset: true })
  }

  const visibleProducts = useMemo<Product[]>(() => {
    let list = products
    if (filter === 'fudge-boxes') list = fudgeBoxes
    else if (filter === 'gift-boxes') list = giftBoxes
    else if (filter !== 'all') list = products.filter((product) => product.slug === filter)

    const sorted = [...list]
    if (sort === 'price-asc') sorted.sort((a, b) => a.price - b.price)
    else if (sort === 'price-desc') sorted.sort((a, b) => b.price - a.price)
    else if (sort === 'name') sorted.sort((a, b) => a.name.localeCompare(b.name))
    return sorted
  }, [filter, sort])

  const activeLabel = useMemo(() => {
    if (filter === 'all') return null
    if (filter === 'fudge-boxes') return 'Fudge Boxes'
    if (filter === 'gift-boxes') return 'Gift Boxes'
    return products.find((product) => product.slug === filter)?.name ?? null
  }, [filter])

  const isFudgeFilter = (slug: string) => fudgeBoxes.some((product) => product.slug === slug)
  const isGiftFilter = (slug: string) => giftBoxes.some((product) => product.slug === slug)

  return (
    <>
      <PageBanner title="Our Products" />

      <section className="section shop" aria-label="Products">
        <div className="container shop__layout">
          <aside className="shop-sidebar" aria-label="Shop by category">
            <p className="script shop-sidebar__script">Shop by</p>

            <div className="shop-filter-group">
              <button
                type="button"
                className={`shop-filter shop-filter--main ${filter === 'all' ? 'is-active' : ''}`}
                onClick={() => setFilter('all')}
                aria-pressed={filter === 'all'}
              >
                All Products
              </button>
            </div>

            <div className="shop-filter-group">
              <button
                type="button"
                className={`shop-filter shop-filter--main ${
                  filter === 'fudge-boxes' || (filter !== 'all' && isFudgeFilter(filter)) ? 'is-current' : ''
                } ${filter === 'fudge-boxes' ? 'is-active' : ''}`}
                onClick={() => setFilter('fudge-boxes')}
                aria-pressed={filter === 'fudge-boxes'}
              >
                Fudge Boxes
              </button>
              <ul className="shop-filter__sublist">
                {fudgeBoxes.map((product) => (
                  <li key={product.slug}>
                    <button
                      type="button"
                      className={`shop-filter shop-filter--sub ${
                        filter === product.slug ? 'is-active' : ''
                      }`}
                      onClick={() => setFilter(product.slug)}
                      aria-pressed={filter === product.slug}
                    >
                      {product.name}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            <div className="shop-filter-group">
              <button
                type="button"
                className={`shop-filter shop-filter--main ${
                  filter === 'gift-boxes' || (filter !== 'all' && isGiftFilter(filter)) ? 'is-current' : ''
                } ${filter === 'gift-boxes' ? 'is-active' : ''}`}
                onClick={() => setFilter('gift-boxes')}
                aria-pressed={filter === 'gift-boxes'}
              >
                Gift Boxes
              </button>
              <ul className="shop-filter__sublist">
                {giftBoxes.map((product) => (
                  <li key={product.slug}>
                    <button
                      type="button"
                      className={`shop-filter shop-filter--sub ${
                        filter === product.slug ? 'is-active' : ''
                      }`}
                      onClick={() => setFilter(product.slug)}
                      aria-pressed={filter === product.slug}
                    >
                      {product.name}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            <div className="shop-sidebar__help">
              <p className="shop-sidebar__help-title">Not sure what to choose?</p>
              <p className="shop-sidebar__help-text">
                Chat to Hein about gift boxes, bulk orders and corporate gifting.
              </p>
              <a href={`tel:${PHONE_HEIN}`} className="text-link">
                <Phone size={15} aria-hidden="true" /> +27 (0) 82 409 3020
              </a>
            </div>
          </aside>

          <div className="shop-panel">
            <div className="shop-panel__head">
              <p className="shop-panel__count" aria-live="polite">
                Showing <strong>{visibleProducts.length}</strong>{' '}
                {visibleProducts.length === 1 ? 'product' : 'products'}
                {activeLabel && (
                  <>
                    {' '}
                    in <strong>{activeLabel}</strong>
                  </>
                )}
              </p>
              <label className="shop-sort">
                <span className="shop-sort__label">Sort by</span>
                <select
                  className="shop-sort__select"
                  value={sort}
                  onChange={(event) => setSort(event.target.value as SortValue)}
                >
                  {SORT_OPTIONS.map((option) => (
                    <option key={option.value} value={option.value}>
                      {option.label}
                    </option>
                  ))}
                </select>
              </label>
            </div>

            {activeLabel && (
              <div className="shop-panel__active">
                <span>
                  Filter: <strong>{activeLabel}</strong>
                </span>
                <button type="button" className="text-link" onClick={() => setFilter('all')}>
                  Clear filter
                </button>
              </div>
            )}

            {visibleProducts.length > 0 ? (
              <div className="shop-grid">
                {visibleProducts.map((product) => (
                  <ProductCard key={product.slug} product={product} eager />
                ))}
              </div>
            ) : (
              <div className="shop-panel__empty">
                <p>No products match this filter.</p>
                <button type="button" className="btn btn-primary" onClick={() => setFilter('all')}>
                  View All Products
                </button>
              </div>
            )}
          </div>
        </div>

        <div className="container">
          <div className="corporate-strip">
            <img
              className="corporate-strip__splash"
              src="/images/decor/splash.png"
              alt=""
              aria-hidden="true"
            />
            <div className="corporate-strip__content">
              <p className="script corporate-strip__script">Gifting, sorted</p>
              <h2 className="corporate-strip__title">Corporate &amp; Bulk Orders</h2>
              <p className="corporate-strip__text">
                Spoiling a team, a wedding or a whole office? We create generous fudge and gift
                box orders, beautifully packed and delivered nationwide. Chat to Hein for a
                tailored quote.
              </p>
            </div>
            <Link to="/contact" className="btn btn-primary corporate-strip__cta">
              Contact Hein <ChevronRight size={16} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>
    </>
  )
}
