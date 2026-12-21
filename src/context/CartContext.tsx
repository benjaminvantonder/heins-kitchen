/* eslint-disable react-refresh/only-export-components -- context files export the provider together with its consumer hook */
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react'
import {
  DELIVERY_FEE,
  FREE_DELIVERY_THRESHOLD,
  getDefaultSelections,
  getProduct,
  type Product,
} from '../data/products'

export interface CartSelection {
  groupId: string
  groupLabel: string
  optionId: string
  optionLabel: string
  optionNote?: string
}

export interface CartLine {
  id: string
  slug: string
  qty: number
  selections: CartSelection[]
}

export interface DetailedCartLine {
  line: CartLine
  product: Product
  lineTotal: number
}

interface CartContextValue {
  lines: DetailedCartLine[]
  itemCount: number
  subtotal: number
  deliveryFee: number
  total: number
  freeDeliveryRemaining: number
  qualifiesForFreeDelivery: boolean
  addToCart: (product: Product, qty?: number, selections?: CartSelection[]) => string
  setQty: (lineId: string, qty: number) => void
  removeLine: (lineId: string) => void
  clearCart: () => void
}

const STORAGE_KEY = 'heins-kitchen-cart-v1'
const MAX_QTY = 99

const CartContext = createContext<CartContextValue | null>(null)

function normalizeSelections(product: Product, selections: CartSelection[] | undefined): CartSelection[] {
  const groups = product.optionGroups ?? []
  return groups.map((group) => {
    const match = selections?.find((selection) => selection.groupId === group.id)
    const option =
      group.options.find((candidate) => candidate.id === match?.optionId) ??
      group.options.find((candidate) => candidate.id === group.defaultOptionId) ??
      group.options[0]
    return {
      groupId: group.id,
      groupLabel: group.label,
      optionId: option.id,
      optionLabel: option.label,
      optionNote: option.note,
    }
  })
}

export function makeLineId(slug: string, selections: CartSelection[]): string {
  const key = selections
    .map((selection) => `${selection.groupId}:${selection.optionId}`)
    .sort()
    .join('|')
  return key ? `${slug}__${key}` : slug
}

function loadStoredLines(): CartLine[] {
  if (typeof window === 'undefined') return []
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY)
    if (!raw) return []
    const parsed: unknown = JSON.parse(raw)
    if (!Array.isArray(parsed)) return []

    const cleaned: CartLine[] = []
    for (const item of parsed) {
      if (!item || typeof item !== 'object') continue
      const candidate = item as Partial<CartLine>
      if (typeof candidate.slug !== 'string') continue
      const product = getProduct(candidate.slug)
      if (!product) continue
      const qty = Math.min(MAX_QTY, Math.max(1, Math.floor(Number(candidate.qty) || 1)))
      const selections = normalizeSelections(
        product,
        Array.isArray(candidate.selections) ? (candidate.selections as CartSelection[]) : undefined,
      )
      const id = makeLineId(product.slug, selections)
      const existing = cleaned.find((line) => line.id === id)
      if (existing) existing.qty = Math.min(MAX_QTY, existing.qty + qty)
      else cleaned.push({ id, slug: product.slug, qty, selections })
    }
    return cleaned
  } catch {
    return []
  }
}

export function CartProvider({ children }: { children: ReactNode }) {
  const [lines, setLines] = useState<CartLine[]>(loadStoredLines)

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(lines))
    } catch {
      // Storage can be unavailable (private mode); the cart simply stays in memory.
    }
  }, [lines])

  const addToCart = useCallback((product: Product, qty = 1, selections?: CartSelection[]) => {
    const normalized = normalizeSelections(product, selections ?? getDefaultSelections(product))
    const id = makeLineId(product.slug, normalized)
    const safeQty = Math.min(MAX_QTY, Math.max(1, Math.floor(qty) || 1))

    setLines((current) => {
      const existing = current.find((line) => line.id === id)
      if (existing) {
        return current.map((line) =>
          line.id === id ? { ...line, qty: Math.min(MAX_QTY, line.qty + safeQty) } : line,
        )
      }
      return [...current, { id, slug: product.slug, qty: safeQty, selections: normalized }]
    })
    return id
  }, [])

  const setQty = useCallback((lineId: string, qty: number) => {
    setLines((current) => {
      if (qty <= 0) return current.filter((line) => line.id !== lineId)
      return current.map((line) =>
        line.id === lineId ? { ...line, qty: Math.min(MAX_QTY, Math.floor(qty)) } : line,
      )
    })
  }, [])

  const removeLine = useCallback((lineId: string) => {
    setLines((current) => current.filter((line) => line.id !== lineId))
  }, [])

  const clearCart = useCallback(() => setLines([]), [])

  const value = useMemo<CartContextValue>(() => {
    const detailed: DetailedCartLine[] = []
    for (const line of lines) {
      const product = getProduct(line.slug)
      if (!product) continue
      detailed.push({ line, product, lineTotal: product.price * line.qty })
    }
    const subtotal = detailed.reduce((sum, item) => sum + item.lineTotal, 0)
    const itemCount = detailed.reduce((sum, item) => sum + item.line.qty, 0)
    const qualifiesForFreeDelivery = subtotal >= FREE_DELIVERY_THRESHOLD
    const deliveryFee = subtotal === 0 || qualifiesForFreeDelivery ? 0 : DELIVERY_FEE
    const total = subtotal + deliveryFee
    const freeDeliveryRemaining = Math.max(0, FREE_DELIVERY_THRESHOLD - subtotal)

    return {
      lines: detailed,
      itemCount,
      subtotal,
      deliveryFee,
      total,
      freeDeliveryRemaining,
      qualifiesForFreeDelivery,
      addToCart,
      setQty,
      removeLine,
      clearCart,
    }
  }, [lines, addToCart, setQty, removeLine, clearCart])

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>
}

export function useCart(): CartContextValue {
  const context = useContext(CartContext)
  if (!context) throw new Error('useCart must be used within a CartProvider')
  return context
}
