import { useEffect, useRef, type ReactNode } from 'react'
import { cn } from '@/lib/utils'

type Props = { open: boolean; onClose: () => void; label: string; className?: string; children: ReactNode }

/** Built on <dialog>, so Escape and keyboard focus work. Tapping outside closes it. */
export default function Modal({ open, onClose, label, className, children }: Props) {
  const ref = useRef<HTMLDialogElement>(null)

  useEffect(() => {
    const dialog = ref.current!
    if (open && !dialog.open) dialog.showModal()
    if (!open && dialog.open) dialog.close()
  }, [open])

  return (
    <dialog
      ref={ref}
      aria-label={label}
      onClose={onClose}
      onClick={(e) => e.target === e.currentTarget && onClose()}
      className={cn('bg-transparent text-foreground backdrop:bg-black/55 backdrop:backdrop-blur-sm', className)}
    >
      {open && children}
    </dialog>
  )
}
