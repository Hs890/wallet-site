import { useMutation } from 'convex/react'
import { useState, type SubmitEvent } from 'react'
import { Field } from '@/components/common/Field'
import { useAction } from '@/components/common/useAction'
import { Button } from '@/components/ui/button'
import { api } from '../../../convex/_generated/api'
import AdminCard from './AdminCard'

const messages: Record<string, string> = {
  INVALID_CREDENTIALS: 'The current password is wrong.',
  PASSWORD_TOO_SHORT: 'Use at least 10 characters.',
  PASSWORD_TOO_COMMON: 'This password is too common. Choose another.',
  RATE_LIMITED: 'Too many tries. Please wait a little.',
}

export default function ChangePassword() {
  const change = useMutation(api.auth.changePassword)
  const [currentPassword, setCurrent] = useState('')
  const [newPassword, setNew] = useState('')
  const [done, setDone] = useState(false)
  const { busy, error, run } = useAction()

  const submit = async (e: SubmitEvent) => {
    e.preventDefault()
    setDone(false)
    const ok = await run(async () => {
      const result = await change({ currentPassword, newPassword, signOutOtherSessions: true })
      if (!result.success) throw new Error(messages[result.userError.error] ?? 'Could not change the password.')
    })
    if (ok) {
      setDone(true)
      setCurrent('')
      setNew('')
    }
  }

  return (
    <form onSubmit={submit}>
      <AdminCard title="Password" hint="Changing it logs out your other devices.">
        <div className="grid gap-4 sm:grid-cols-2">
          <Field label="Current password" type="password" autoComplete="current-password" required value={currentPassword} onChange={(e) => setCurrent(e.target.value)} />
          <Field label="New password (10+ characters)" type="password" autoComplete="new-password" required value={newPassword} onChange={(e) => setNew(e.target.value)} />
        </div>
        {error && <p className="font-bold" role="alert">{error}</p>}
        {done && <p className="font-semibold text-primary" role="status">Password changed.</p>}
        <Button type="submit" size="xl" variant="outline" disabled={busy}>Change password</Button>
      </AdminCard>
    </form>
  )
}
