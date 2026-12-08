import { XIcon } from '@phosphor-icons/react'
import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import ButtonLink from '@/components/common/ButtonLink'
import CartLine from '@/components/common/CartLine'
import Modal from '@/components/common/Modal'
import { Button } from '@/components/ui/button'
import { useCartDetails } from '@/hooks'
import { formatPrice } from '@/lib/format'
import { useCart } from '@/store/cart'

/** Side cart. Opens when something is added or the bag icon is tapped. */
export default function CartDrawer() {
  const { isOpen, close } = useCart()
  const { lines, count, subtotal } = useCartDetails()
  const { pathname } = useLocation()

  useEffect(close, [pathname, close])

  return (
    <Modal open={isOpen} onClose={close} label="Your cart" className="m-0 ml-auto h-dvh max-h-dvh w-full max-w-md">
      <div className="flex h-full flex-col bg-background/85 backdrop-blur-2xl">
        <div className="flex items-center justify-between border-b p-4">
          <h2 className="text-xl font-semibold">Your Cart ({count})</h2>
          <Button variant="ghost" size="icon-lg" aria-label="Close cart" onClick={close}>
            <XIcon />
          </Button>
        </div>

        {lines.length ? (
          <>
            <ul className="flex-1 space-y-3 overflow-y-auto p-4">
              {lines.map((line) => (
                <CartLine key={line.item.productId + line.item.color} line={line} />
              ))}
            </ul>
            <div className="space-y-3 border-t p-4">
              <p className="flex justify-between text-lg font-bold">
                <span>Subtotal</span> <span>{formatPrice(subtotal)}</span>
              </p>
              <ButtonLink to="/cart" onClick={close} className="w-full">Checkout</ButtonLink>
              <Button variant="outline" size="xl" className="w-full" onClick={close}>Continue shopping</Button>
            </div>
          </>
        ) : (
          <div className="flex flex-1 flex-col items-center justify-center gap-4">
            <p className="text-xl">Your cart is empty</p>
            <ButtonLink to="/shop" onClick={close}>Browse wallets</ButtonLink>
          </div>
        )}
      </div>
    </Modal>
  )
}
