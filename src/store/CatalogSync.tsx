import { useQuery } from 'convex/react'
import { useEffect } from 'react'
import { defaultSettings } from '@/data/sample'
import { STOCK_ENABLED } from '@/lib/stock'
import { api } from '../../convex/_generated/api'
import { useCatalog } from './catalog'

const CACHE_KEY = 'catalog-cache-v1'

/** The last catalog this browser saw, so a returning visitor sees the shop at once. */
function saved() {
  try {
    const data = JSON.parse(localStorage.getItem(CACHE_KEY) ?? 'null')
    return data?.products ? data : null
  } catch {
    return null
  }
}

const first = saved()
if (first) useCatalog.setState({ ...first, ready: true })

/** Listens to the database; changes show up on every open page automatically. */
export default function CatalogSync() {
  const data = useQuery(api.catalog.get)

  useEffect(() => {
    if (!data) return
    const products = STOCK_ENABLED ? data.products : data.products.map((p) => ({ ...p, stock: undefined }))
    useCatalog.setState({ ...data, products, settings: data.settings ?? defaultSettings, ready: true })
    try {
      localStorage.setItem(CACHE_KEY, JSON.stringify(data))
    } catch {
      // storage full or blocked: the site still works, just without the quick start
    }
  }, [data])

  return null
}
