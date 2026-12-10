import { createContext, useContext, useEffect, useMemo, useState } from 'react'
import { DELIVERY_FEE, DISCOUNT_RATE, initialCartItems, promoCodes } from '../data/cartData'

const CartContext = createContext(null)
const STORAGE_KEY = 'afriva-cart'

function loadCart() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY))
    if (saved && Array.isArray(saved.items)) {
      // Images are build-time imports, so re-attach them from the demo data by id.
      const images = Object.fromEntries(initialCartItems.map((i) => [i.id, i.image]))
      return { items: saved.items.map((i) => ({ ...i, image: images[i.id] ?? i.image })), promo: saved.promo ?? null }
    }
  } catch {
    /* ignore broken storage */
  }
  return { items: initialCartItems, promo: null }
}

/** Shared cart for Cart page, Checkout page and the navbar badge. Saved in localStorage. */
export function CartProvider({ children }) {
  const [state, setState] = useState(loadCart)
  const { items, promo } = state

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state))
    } catch {
      /* storage full or blocked */
    }
  }, [state])

  const summary = useMemo(() => {
    const subtotal = items.reduce((sum, i) => sum + i.price * i.qty, 0)
    const discount = Math.round(subtotal * DISCOUNT_RATE)
    const promoDiscount = promo ? Math.round(subtotal * promoCodes[promo]) : 0
    const delivery = items.length ? DELIVERY_FEE : 0
    return {
      subtotal,
      discount,
      discountRate: DISCOUNT_RATE,
      promo,
      promoDiscount,
      delivery,
      total: subtotal - discount - promoDiscount + delivery,
    }
  }, [items, promo])

  const value = useMemo(
    () => ({
      items,
      summary,
      count: items.reduce((n, i) => n + i.qty, 0),
      updateQty: (id, qty) =>
        setState((s) => ({ ...s, items: s.items.map((i) => (i.id === id ? { ...i, qty } : i)) })),
      addItem: (product, qty = 1) =>
        setState((s) => {
          const match = s.items.find(
            (i) => i.productId === product.productId && i.size === product.size && i.color === product.color,
          )
          if (match) {
            return { ...s, items: s.items.map((i) => (i === match ? { ...i, qty: i.qty + qty } : i)) }
          }
          const id = `cart-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`
          return { ...s, items: [...s.items, { ...product, id, qty }] }
        }),
      removeItem: (id) => setState((s) => ({ ...s, items: s.items.filter((i) => i.id !== id) })),
      applyPromo: (code) => {
        if (!promoCodes[code]) return false
        setState((s) => ({ ...s, promo: code }))
        return true
      },
      clearCart: () => setState({ items: [], promo: null }),
    }),
    [items, summary],
  )

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>
}

// eslint-disable-next-line react-refresh/only-export-components
export function useCart() {
  const ctx = useContext(CartContext)
  if (!ctx) throw new Error('useCart must be used inside <CartProvider>')
  return ctx
}
