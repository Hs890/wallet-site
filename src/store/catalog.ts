// All products, categories and settings. Pages and admin only talk to this store.
// The data lives in Convex; CatalogSync keeps this store up to date.
import { create } from 'zustand'
import { defaultSettings } from '@/data/sample'
import { convex } from '@/lib/convex'
import type { Category, Product, Settings } from '@/types'
import { api } from '../../convex/_generated/api'

type Data = { products: Product[]; categories: Category[]; settings: Settings }

type CatalogState = Data & {
  ready: boolean // false until the first data arrives
  saveProduct: (product: Product) => Promise<unknown>
  deleteProduct: (id: string) => Promise<unknown>
  adjustStock: (id: string, change: number) => Promise<unknown>
  saveCategory: (category: Category) => Promise<unknown>
  deleteCategory: (slug: string) => Promise<unknown>
  saveSettings: (settings: Settings) => Promise<unknown>
}

export const useCatalog = create<CatalogState>()(() => ({
  ready: false,
  products: [],
  categories: [],
  settings: defaultSettings,

  saveProduct: (product) => convex.mutation(api.catalog.saveProduct, { product }),
  deleteProduct: (id) => convex.mutation(api.catalog.deleteProduct, { id }),
  adjustStock: (id, change) => convex.mutation(api.catalog.adjustStock, { id, change }),
  saveCategory: (category) => convex.mutation(api.catalog.saveCategory, { category }),
  deleteCategory: (slug) => convex.mutation(api.catalog.deleteCategory, { slug }),
  saveSettings: (settings) => convex.mutation(api.catalog.saveSettings, { settings }),
}))
