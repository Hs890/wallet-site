import { useQuery } from 'convex/react'
import { useEffect } from 'react'
import { defaultSettings } from '@/data/sample'
import { STOCK_ENABLED } from '@/lib/stock'
import { api } from '../../convex/_generated/api'
import { useCatalog } from './catalog'

/** Listens to the database; changes show up on every open page automatically. */
export default function CatalogSync() {
  const data = useQuery(api.catalog.get)

  useEffect(() => {
    if (!data) return
    const products = STOCK_ENABLED ? data.products : data.products.map((p) => ({ ...p, stock: undefined }))
    useCatalog.setState({ ...data, products, settings: data.settings ?? defaultSettings, ready: true })
  }, [data])

  return null
}
