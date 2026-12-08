import type { VariantProps } from 'class-variance-authority'
import { Link, type LinkProps } from 'react-router-dom'
import { buttonVariants } from '@/components/ui/button'
import { cn } from '@/lib/utils'

/** A link that looks like a button. */
export default function ButtonLink({
  variant,
  className,
  ...props
}: LinkProps & Pick<VariantProps<typeof buttonVariants>, 'variant'>) {
  return <Link className={cn(buttonVariants({ variant, size: 'xl' }), className)} {...props} />
}
