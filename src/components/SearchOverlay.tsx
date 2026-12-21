import { useEffect, useMemo, useRef, useState, type FormEvent } from 'react'
import { createPortal } from 'react-dom'
import { useNavigate } from 'react-router-dom'
import { ArrowRight, Search, X } from 'lucide-react'
import { searchProducts } from '../data/products'
import { useUI } from '../context/UIContext'
import { useLockBodyScroll } from '../lib/hooks'
import { formatRand } from '../lib/format'

const POPULAR_SEARCHES = ['Fudge box', 'Gift box', 'Cookies', 'Rusks', 'Nougat', 'Jam']

export default function SearchOverlay() {
  const { searchOpen, closeSearch } = useUI()
  const [query, setQuery] = useState('')
  const inputRef = useRef<HTMLInputElement>(null)
  const navigate = useNavigate()

  useLockBodyScroll(searchOpen)

  useEffect(() => {
    if (!searchOpen) return
    const timer = window.setTimeout(() => inputRef.current?.focus(), 60)
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') closeSearch()
    }
    window.addEventListener('keydown', onKeyDown)
    return () => {
      window.clearTimeout(timer)
      window.removeEventListener('keydown', onKeyDown)
    }
  }, [searchOpen, closeSearch])

  const results = useMemo(() => {
    const trimmed = query.trim()
    if (!trimmed) return []
    return searchProducts(trimmed)
  }, [query])

  if (!searchOpen) return null

  const goToResults = (term: string) => {
    const trimmed = term.trim()
    closeSearch()
    navigate(trimmed ? `/search?q=${encodeURIComponent(trimmed)}` : '/search')
  }

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault()
    goToResults(query)
  }

  return createPortal(
    <div className="search-overlay" role="dialog" aria-modal="true" aria-label="Search products">
      <button
        type="button"
        className="search-overlay__backdrop"
        aria-label="Close search"
        onClick={closeSearch}
      />
      <div className="search-panel">
        <button
          type="button"
          className="icon-btn icon-btn--bordered search-panel__close"
          onClick={closeSearch}
          aria-label="Close search"
        >
          <X size={20} aria-hidden="true" />
        </button>

        <p className="script search-panel__script">What are you craving?</p>
        <h2 className="search-panel__title">Search Hein’s Kitchen</h2>

        <form className="search-panel__form" onSubmit={handleSubmit} role="search">
          <Search size={20} className="search-panel__input-icon" aria-hidden="true" />
          <label htmlFor="site-search" className="sr-only">
            Search products
          </label>
          <input
            ref={inputRef}
            id="site-search"
            type="search"
            className="search-panel__input"
            placeholder="Search fudge, rusks, gifts…"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            autoComplete="off"
          />
          <button type="submit" className="btn btn-primary btn-sm search-panel__submit">
            Search
          </button>
        </form>

        {query.trim() === '' ? (
          <div className="search-panel__popular">
            <p className="search-panel__label">Popular searches</p>
            <div className="chip-row">
              {POPULAR_SEARCHES.map((term) => (
                <button
                  key={term}
                  type="button"
                  className="chip"
                  onClick={() => {
                    setQuery(term)
                    inputRef.current?.focus()
                  }}
                >
                  {term}
                </button>
              ))}
            </div>
          </div>
        ) : results.length === 0 ? (
          <div className="search-panel__none">
            <p>
              No products match <strong>“{query.trim()}”</strong>.
            </p>
            <button type="button" className="text-link" onClick={() => setQuery('')}>
              Clear search
            </button>
          </div>
        ) : (
          <div className="search-panel__results">
            <p className="search-panel__label">
              {results.length} {results.length === 1 ? 'product' : 'products'} found
            </p>
            <ul className="search-results">
              {results.slice(0, 5).map((product) => (
                <li key={product.slug}>
                  <button
                    type="button"
                    className="search-result"
                    onClick={() => {
                      closeSearch()
                      navigate(`/product/${product.slug}`)
                    }}
                  >
                    <span
                      className={`search-result__media${product.imageMode === 'photo' ? ' search-result__media--photo' : ''}`}
                    >
                      <img src={product.image} alt="" loading="lazy" />
                    </span>
                    <span className="search-result__text">
                      <span className="search-result__name">{product.name}</span>
                      <span className="search-result__meta">{product.categoryLabel}</span>
                    </span>
                    <span className="search-result__price">{formatRand(product.price)}</span>
                  </button>
                </li>
              ))}
            </ul>
            <button
              type="button"
              className="search-panel__all text-link"
              onClick={() => goToResults(query)}
            >
              View all results for “{query.trim()}” <ArrowRight size={15} aria-hidden="true" />
            </button>
          </div>
        )}
      </div>
    </div>,
    document.body,
  )
}
