/* eslint-disable react-refresh/only-export-components -- context files export the provider together with its consumer hook */
import { createContext, useCallback, useContext, useMemo, useState, type ReactNode } from 'react'

interface UIContextValue {
  cartOpen: boolean
  searchOpen: boolean
  menuOpen: boolean
  openCart: () => void
  closeCart: () => void
  openSearch: () => void
  closeSearch: () => void
  toggleMenu: () => void
  closeMenu: () => void
}

const UIContext = createContext<UIContextValue | null>(null)

export function UIProvider({ children }: { children: ReactNode }) {
  const [cartOpen, setCartOpen] = useState(false)
  const [searchOpen, setSearchOpen] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  const openCart = useCallback(() => {
    setSearchOpen(false)
    setMenuOpen(false)
    setCartOpen(true)
  }, [])
  const closeCart = useCallback(() => setCartOpen(false), [])
  const openSearch = useCallback(() => {
    setCartOpen(false)
    setMenuOpen(false)
    setSearchOpen(true)
  }, [])
  const closeSearch = useCallback(() => setSearchOpen(false), [])
  const toggleMenu = useCallback(() => {
    setCartOpen(false)
    setSearchOpen(false)
    setMenuOpen((open) => !open)
  }, [])
  const closeMenu = useCallback(() => setMenuOpen(false), [])

  const value = useMemo<UIContextValue>(
    () => ({
      cartOpen,
      searchOpen,
      menuOpen,
      openCart,
      closeCart,
      openSearch,
      closeSearch,
      toggleMenu,
      closeMenu,
    }),
    [cartOpen, searchOpen, menuOpen, openCart, closeCart, openSearch, closeSearch, toggleMenu, closeMenu],
  )

  return <UIContext.Provider value={value}>{children}</UIContext.Provider>
}

export function useUI(): UIContextValue {
  const context = useContext(UIContext)
  if (!context) throw new Error('useUI must be used within a UIProvider')
  return context
}
