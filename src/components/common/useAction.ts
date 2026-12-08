import { ConvexError } from 'convex/values'
import { useState } from 'react'

/** Runs a save, delete or upload and keeps track of "busy" and the error message. */
export function useAction() {
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')

  const run = async (action: () => unknown) => {
    setBusy(true)
    setError('')
    try {
      await action()
      return true
    } catch (e) {
      setError(e instanceof ConvexError ? String(e.data) : (e as Error).message)
      return false
    } finally {
      setBusy(false)
    }
  }

  return { busy, error, run }
}
