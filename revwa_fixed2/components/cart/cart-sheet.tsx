'use client'

import { Minus, Plus, ShoppingBag, X } from 'lucide-react'
import Image from 'next/image'
import Link from 'next/link'
import { useEffect } from 'react'
import { Button } from '@/components/ui/button'
import { formatMoney } from '@/lib/shopify-types'
import { useCart } from './cart-provider'

export function CartSheet() {
  const { cart, isOpen, closeCart, updateItem, removeItem, isPending } = useCart()

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden'
      return () => {
        document.body.style.overflow = ''
      }
    }
  }, [isOpen])

  const lines = cart?.lines ?? []
  const isEmpty = lines.length === 0
  const checkoutUrl = cart?.checkoutUrl?.trim() ?? ''

  function openCheckout(url: string) {
    if (!url) return

    const nextUrl =
      url.startsWith('mailto:') || url.includes('channel=')
        ? url
        : `${url}${url.includes('?') ? '&' : '?'}channel=online_store`

    if (typeof window !== 'undefined' && window.self !== window.top) {
      window.open(nextUrl, '_blank')
    } else {
      window.location.href = nextUrl
    }
  }

  return (
    <div
      className={`fixed inset-0 z-50 ${isOpen ? '' : 'pointer-events-none'}`}
      aria-hidden={!isOpen}
    >
      <div
        onClick={closeCart}
        className={`absolute inset-0 bg-foreground/40 transition-opacity duration-300 ${
          isOpen ? 'opacity-100' : 'opacity-0'
        }`}
      />
      <aside
        role="dialog"
        aria-label="Shopping cart"
        className={`absolute right-0 top-0 flex h-full w-full max-w-md flex-col bg-background shadow-2xl transition-transform duration-300 ${
          isOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        <header className="flex items-center justify-between border-b border-border px-6 py-5">
          <h2 className="font-display text-lg font-semibold uppercase tracking-wide">
            Your Cart
            {cart && cart.totalQuantity > 0 ? ` (${cart.totalQuantity})` : ''}
          </h2>
          <button
            onClick={closeCart}
            aria-label="Close cart"
            className="rounded-sm p-1 text-muted-foreground transition-colors hover:text-foreground"
          >
            <X className="size-5" />
          </button>
        </header>

        {isEmpty ? (
          <div className="flex flex-1 flex-col items-center justify-center gap-4 px-6 text-center">
            <ShoppingBag className="size-10 text-muted-foreground" />
            <p className="text-muted-foreground">Your cart is empty.</p>
            <Button variant="outline" onClick={closeCart}>
              Continue browsing
            </Button>
          </div>
        ) : (
          <>
            <ul className="flex-1 divide-y divide-border overflow-y-auto px-6">
              {lines.map((line) => (
                <li key={line.id} className="flex gap-4 py-5">
                  <Link
                    href={`/products/${line.merchandise.product.handle}`}
                    onClick={closeCart}
                    className="relative size-20 shrink-0 overflow-hidden rounded-md border border-border bg-muted"
                  >
                    {line.merchandise.product.featuredImage && (
                      <Image
                        src={line.merchandise.product.featuredImage.url || '/placeholder.svg'}
                        alt={line.merchandise.product.featuredImage.altText ?? line.merchandise.product.title}
                        fill
                        sizes="80px"
                        className="object-cover"
                      />
                    )}
                  </Link>
                  <div className="flex flex-1 flex-col">
                    <div className="flex justify-between gap-2">
                      <Link
                        href={`/products/${line.merchandise.product.handle}`}
                        onClick={closeCart}
                        className="text-sm font-medium leading-snug hover:text-accent"
                      >
                        {line.merchandise.product.title}
                      </Link>
                      <button
                        onClick={() => removeItem(line.id)}
                        aria-label="Remove item"
                        className="text-muted-foreground transition-colors hover:text-destructive"
                      >
                        <X className="size-4" />
                      </button>
                    </div>
                    <p className="mt-1 text-xs text-muted-foreground">
                      {line.merchandise.title !== 'Default Title' ? line.merchandise.title : 'Framed model'}
                    </p>
                    <div className="mt-auto flex items-center justify-between pt-3">
                      <div className="flex items-center rounded-md border border-border">
                        <button
                          onClick={() => updateItem(line.id, line.quantity - 1)}
                          disabled={isPending}
                          aria-label="Decrease quantity"
                          className="px-2 py-1.5 text-muted-foreground transition-colors hover:text-foreground disabled:opacity-50"
                        >
                          <Minus className="size-3.5" />
                        </button>
                        <span className="min-w-8 text-center text-sm tabular-nums">
                          {line.quantity}
                        </span>
                        <button
                          onClick={() => updateItem(line.id, line.quantity + 1)}
                          disabled={isPending}
                          aria-label="Increase quantity"
                          className="px-2 py-1.5 text-muted-foreground transition-colors hover:text-foreground disabled:opacity-50"
                        >
                          <Plus className="size-3.5" />
                        </button>
                      </div>
                      <span className="text-sm font-semibold tabular-nums">
                        {formatMoney(line.cost.totalAmount)}
                      </span>
                    </div>
                  </div>
                </li>
              ))}
            </ul>

            <footer className="border-t border-border px-6 py-5">
              <div className="flex items-center justify-between pb-1 text-sm text-muted-foreground">
                <span>Subtotal</span>
                <span className="font-medium text-foreground tabular-nums">
                  {cart ? formatMoney(cart.cost.subtotalAmount) : '-'}
                </span>
              </div>
              <p className="pb-4 text-xs text-muted-foreground">
                Shipping and taxes calculated at checkout.
              </p>
              <Button
                className="w-full"
                size="lg"
                disabled={!checkoutUrl || isPending}
                onClick={() => openCheckout(checkoutUrl)}
              >
                Checkout
              </Button>
            </footer>
          </>
        )}
      </aside>
    </div>
  )
}
