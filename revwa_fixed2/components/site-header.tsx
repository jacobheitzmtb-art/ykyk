'use client'

import { ShoppingBag } from 'lucide-react'
import Link from 'next/link'
import { useCart } from '@/components/cart/cart-provider'

export function SiteHeader() {
  const { cart, openCart } = useCart()
  const count = cart?.totalQuantity ?? 0

  return (
    <header className="sticky top-0 z-40 border-b border-border bg-background/95 backdrop-blur-md">
      <div className="mx-auto flex h-20 max-w-6xl items-center justify-between px-4 sm:px-6">
        <Link href="/" className="flex items-center gap-2">
          <span className="font-display text-[1.35rem] font-bold tracking-[0.01em] text-foreground">
            Rev<span className="text-accent">Wall</span>
          </span>
        </Link>

        <nav className="hidden items-center gap-7 md:flex">
          <Link
            href="/#collection"
            className="text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
          >
            Shop
          </Link>
          <Link
            href="/products"
            className="text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
          >
            All Models
          </Link>
          <Link
            href="/#details"
            className="text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
          >
            About
          </Link>
          <Link
            href="/#faq"
            className="text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
          >
            FAQ
          </Link>
        </nav>

        <button
          onClick={openCart}
          aria-label={`Open cart, ${count} items`}
          className="relative flex size-10 items-center justify-center rounded-md text-foreground transition-colors hover:bg-secondary"
        >
          <ShoppingBag className="size-5" />
          {count > 0 && (
            <span className="absolute -right-0.5 -top-0.5 flex size-5 items-center justify-center rounded-full bg-accent text-[11px] font-semibold text-accent-foreground tabular-nums">
              {count}
            </span>
          )}
        </button>
      </div>
    </header>
  )
}
