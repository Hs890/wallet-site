import ButtonLink from '@/components/common/ButtonLink'
import EmptyState from '@/components/common/EmptyState'

export default function NotFound() {
  return (
    <EmptyState title="Page not found">
      <ButtonLink to="/">Go home</ButtonLink>
    </EmptyState>
  )
}
