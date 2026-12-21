import { Link } from 'react-router-dom'
import type { Product } from '../data/products'
import { formatRand } from '../lib/format'

interface ProductCardProps {
  product: Product
  eager?: boolean
}

export default function ProductCard({ product, eager = false }: ProductCardProps) {
  const isPhoto = product.imageMode === 'photo'

  return (
    <Link
      to={`/product/${product.slug}`}
      className="product-card"
      aria-label={`${product.name}, ${formatRand(product.price)}`}
    >
      <div
        className={`product-card__media${isPhoto ? ' product-card__media--photo' : ''}`}
      >
        <img
          src={product.image}
          alt={product.imageAlt}
          width={isPhoto ? 603 : 625}
          height={isPhoto ? 402 : 395}
          loading={eager ? 'eager' : 'lazy'}
          decoding="async"
          className="product-card__img"
        />
      </div>
      <div className="product-card__body">
        <h3 className="product-card__name">{product.name}</h3>
        <p className="product-card__price">{formatRand(product.price)}</p>
      </div>
    </Link>
  )
}
