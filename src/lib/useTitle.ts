import { useEffect } from 'react'
import { siteName } from '@/data/site'

/** Browser tab title for the current page. */
export function useTitle(title: string) {
  useEffect(() => {
    document.title = `${title} | ${siteName}`
    return () => {
      document.title = siteName
    }
  }, [title])
}
