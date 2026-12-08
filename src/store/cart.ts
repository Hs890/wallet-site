import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import type { CartItem } from '@/types'

type CartState = {
  items: CartItem[]
  isOpen: boolean // the side cart
  open: () => void
  close: () => void
  add: (item: CartItem) => void
  setQty: (item: CartItem, qty: number) => void
  remove: (item: CartItem) => void
  clear: () => void
}

const same = (a: CartItem, b: CartItem) => a.productId === b.productId && a.color === b.color
const limit = (qty: number) => Math.min(99, Math.max(1, qty))

// Only ids and quantities are saved, so prices always come from the latest catalog.
export const useCart = create<CartState>()(
  persist(
    (set) => ({
      items: [],
      isOpen: false,
      open: () => set({ isOpen: true }),
      close: () => set({ isOpen: false }),
      add: (item) =>
        set(({ items }) => ({
          isOpen: true,
          items: items.some((i) => same(i, item))
            ? items.map((i) => (same(i, item) ? { ...i, qty: limit(i.qty + item.qty) } : i))
            : [...items, { ...item, qty: limit(item.qty) }],
        })),
      setQty: (item, qty) =>
        set(({ items }) => ({ items: items.map((i) => (same(i, item) ? { ...i, qty: limit(qty) } : i)) })),
      remove: (item) => set(({ items }) => ({ items: items.filter((i) => !same(i, item)) })),
      clear: () => set({ items: [] }),
    }),
    { name: 'ell-cart', partialize: (s) => ({ items: s.items }) },
  ),
)
