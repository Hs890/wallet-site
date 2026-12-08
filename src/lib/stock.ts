import type { Product, Settings } from '@/types'

/**
 * Stock counting is OFF: every product has unlimited pieces.
 * Orders happen on WhatsApp, so stock cannot go down by itself.
 * Change to `true` to bring back quantities, "Add / Sold" and low stock warnings.
 */
export const STOCK_ENABLED: boolean = false

export const DEFAULT_LOW_STOCK = 5

/** Still available, but at or below the limit the admin set. */
export const isLowStock = (product: Product, settings: Settings) =>
  product.inStock && product.stock !== undefined && product.stock <= (settings.lowStock ?? DEFAULT_LOW_STOCK)
