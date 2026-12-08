import { useSignInWithUsernamePassword } from '@convex-dev/auth/methods/username-password/react'
import { useConvexAuth } from 'convex/react'
import { ConvexError } from 'convex/values'
import { useState, type SubmitEvent } from 'react'
import { Link, Navigate } from 'react-router-dom'
import { Field } from '@/components/common/Field'
import PageTitle from '@/components/common/PageTitle'
import Logo from '@/components/layout/Logo'
import { Button } from '@/components/ui/button'
import { api } from '../../../convex/_generated/api'

const messages: Record<string, string> = {
  USER_NOT_FOUND: 'No account with this email.',
  INVALID_CREDENTIALS: 'Wrong password.',
  RATE_LIMITED: 'Too many tries. Please wait a little.',
}

// There is no sign up page. The admin account is created from the terminal (see README).
export default function Login() {
  const { isAuthenticated } = useConvexAuth()
  const { signIn, pending: busy } = useSignInWithUsernamePassword(api.auth)
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')

  if (isAuthenticated) return <Navigate to="/admin" replace />

  const submit = async (e: SubmitEvent) => {
    e.preventDefault()
    setError('')
    const result = await signIn({ username: email.trim(), password })
    if (result.status === 'complete') return
    const { userError } = result
    if (userError.error === 'OTHER_ERROR') {
      const cause = userError.cause
      setError(cause instanceof ConvexError ? String(cause.data) : 'Something went wrong. Please try again.')
    } else {
      setError(messages[userError.error] ?? 'Please check your email and password.')
    }
  }

  return (
    <div className="grid min-h-screen place-items-center p-4">
      <form onSubmit={submit} className="glass w-full max-w-sm space-y-5 rounded-lg p-8">
        <Logo />
        <PageTitle title="Admin Login" />
        <Field label="Email" type="email" autoComplete="username" required value={email} onChange={(e) => setEmail(e.target.value)} />
        <Field label="Password" type="password" autoComplete="current-password" required value={password} onChange={(e) => setPassword(e.target.value)} />
        {error && <p className="text-sm font-bold" role="alert">{error}</p>}
        <Button type="submit" size="xl" className="w-full" disabled={busy}>
          {busy ? 'Please wait…' : 'Log in'}
        </Button>
        <Link to="/" className="block text-center text-sm underline">Back to website</Link>
      </form>
    </div>
  )
}
