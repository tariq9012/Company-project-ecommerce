import { createContext, useContext, useEffect, useMemo, useState } from 'react'
import { initialWishlist } from '../data/wishlistData'

const WishlistContext = createContext(null)
const STORAGE_KEY = 'afriva-wishlist'

function loadWishlist() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY))
    if (Array.isArray(saved)) return saved
  } catch {
    /* ignore broken storage */
  }
  return initialWishlist
}

/** Shared wishlist for the Wishlist page and the navbar. Saved in localStorage. */
export function WishlistProvider({ children }) {
  const [items, setItems] = useState(loadWishlist)

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(items))
    } catch {
      /* storage full or blocked */
    }
  }, [items])

  const value = useMemo(
    () => ({
      items,
      count: items.length,
      removeItem: (id) => setItems((list) => list.filter((i) => i.id !== id)),
      clearWishlist: () => setItems([]),
    }),
    [items],
  )

  return <WishlistContext.Provider value={value}>{children}</WishlistContext.Provider>
}

// eslint-disable-next-line react-refresh/only-export-components
export function useWishlist() {
  const ctx = useContext(WishlistContext)
  if (!ctx) throw new Error('useWishlist must be used inside <WishlistProvider>')
  return ctx
}
