import { useMemo, useState, type FormEvent } from 'react'
import { useSearchParams } from 'react-router-dom'
import { Search as SearchIcon, SearchX } from 'lucide-react'
import PageBanner from '../components/PageBanner'
import ProductCard from '../components/ProductCard'
import { searchProducts, type Product } from '../data/products'
import { usePageTitle } from '../lib/hooks'

const CHIPS = [
  { id: 'all', label: 'All' },
  { id: 'gift', label: 'Gift Boxes' },
  { id: '10', label: '10 Packets' },
  { id: '20', label: '20 Packets' },
  { id: '30', label: '30 Packets' },
] as const

type ChipId = (typeof CHIPS)[number]['id']

const POPULAR_SEARCHES = ['Fudge', 'Gift box', 'Cookies', 'Rusks', 'Nougat']

function matchesChip(product: Product, chip: ChipId): boolean {
  if (chip === 'all') return true
  if (chip === 'gift') return product.category === 'gift-boxes'
  return product.size === Number(chip)
}

export default function Search() {
  usePageTitle('Search')
  const [searchParams, setSearchParams] = useSearchParams()
  const q = searchParams.get('q')?.trim() ?? ''
  const [input, setInput] = useState(q)
  const [chip, setChip] = useState<ChipId>('all')
  const [syncedQuery, setSyncedQuery] = useState(q)

  // Reset the text box and category chip whenever the URL query changes.
  if (syncedQuery !== q) {
    setSyncedQuery(q)
    setInput(q)
    setChip('all')
  }

  const baseResults = useMemo(() => searchProducts(q), [q])
  const results = useMemo(
    () => baseResults.filter((product) => matchesChip(product, chip)),
    [baseResults, chip],
  )

  const applyQuery = (value: string) => {
    const trimmed = value.trim()
    if (trimmed === q) {
      setChip('all')
      return
    }
    setSearchParams(trimmed ? { q: trimmed } : {}, { preventScrollReset: true })
  }

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault()
    applyQuery(input)
  }

  const clearSearch = () => {
    setInput('')
    setChip('all')
    setSearchParams({}, { preventScrollReset: true })
  }

  return (
    <>
      <PageBanner title="Search" />

      <section className="section search-page" aria-label="Search products">
        <div className="container">
          <form className="search-bar" onSubmit={handleSubmit} role="search">
            <SearchIcon size={22} className="search-bar__icon" aria-hidden="true" />
            <label htmlFor="page-search" className="sr-only">
              Search products
            </label>
            <input
              id="page-search"
              type="search"
              className="search-bar__input"
              placeholder="Search fudge, gift boxes, cookies…"
              value={input}
              onChange={(event) => setInput(event.target.value)}
              autoComplete="off"
            />
            <button type="submit" className="btn btn-primary search-bar__btn">
              Search
            </button>
          </form>

          <div className="search-popular">
            <span>Popular:</span>
            {POPULAR_SEARCHES.map((term) => (
              <button
                key={term}
                type="button"
                className="search-popular__term"
                onClick={() => {
                  setInput(term)
                  applyQuery(term)
                }}
              >
                {term}
              </button>
            ))}
          </div>

          <div className="search-results-panel">
            <div className="search-results-panel__tab">
              <span className="script">Search Results ({results.length})</span>
            </div>

            <div className="search-results-panel__body">
              <div className="chip-row chip-row--center" role="group" aria-label="Filter results">
                {CHIPS.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    className={`chip chip--lg ${chip === item.id ? 'chip--active' : ''}`}
                    aria-pressed={chip === item.id}
                    onClick={() => setChip(item.id)}
                  >
                    {item.label}
                  </button>
                ))}
              </div>

              <p className="search-results-panel__summary" aria-live="polite">
                {q ? (
                  <>
                    Showing {results.length} {results.length === 1 ? 'result' : 'results'} for{' '}
                    <strong>“{q}”</strong>
                    {chip !== 'all' && (
                      <>
                        {' '}
                        in <strong>{CHIPS.find((item) => item.id === chip)?.label}</strong>
                      </>
                    )}
                  </>
                ) : (
                  'Browse our full range below, or search for something specific above.'
                )}
              </p>

              {results.length > 0 ? (
                <div className="search-grid">
                  {results.map((product) => (
                    <ProductCard key={product.slug} product={product} eager />
                  ))}
                </div>
              ) : (
                <div className="search-empty">
                  <span className="empty-state__icon">
                    <SearchX size={32} strokeWidth={1.5} aria-hidden="true" />
                  </span>
                  <h3>No products found</h3>
                  <p>
                    {q ? (
                      <>
                        We couldn’t find anything matching <strong>“{q}”</strong>
                        {chip !== 'all' ? ' in this category' : ''}. Try a different word, or
                        browse our full range.
                      </>
                    ) : (
                      'No products match this filter. Try one of our other categories.'
                    )}
                  </p>
                  <div className="search-empty__actions">
                    {chip !== 'all' && (
                      <button type="button" className="btn btn-outline" onClick={() => setChip('all')}>
                        Search All Categories
                      </button>
                    )}
                    <button type="button" className="btn btn-primary" onClick={clearSearch}>
                      View All Products
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
