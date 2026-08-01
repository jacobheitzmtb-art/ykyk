'use client'

import { Check, Loader2, ShoppingBag } from 'lucide-react'
import { useState } from 'react'
import { useCart } from '@/components/cart/cart-provider'
import { Button } from '@/components/ui/button'

export function AddToCartButton({
  variantId,
  available,
}: {
  variantId: string | null
  available: boolean
}) {
  const { addItem } = useCart()
  const [loading, setLoading] = useState(false)
  const [added, setAdded] = useState(false)

  async function handleClick() {
    if (!variantId || loading) return
    setLoading(true)
    try {
      await addItem(variantId)
      setAdded(true)
      setTimeout(() => setAdded(false), 2000)
    } finally {
      setLoading(false)
    }
  }

  if (!available || !variantId) {
    return (
      <Button size="lg" className="w-full" disabled>
        Sold out
      </Button>
    )
  }

  return (
    <Button size="lg" className="w-full" onClick={handleClick} disabled={loading}>
      {loading ? (
        <>
          <Loader2 className="size-4 animate-spin" /> Adding...
        </>
      ) : added ? (
        <>
          <Check className="size-4" /> Added to cart
        </>
      ) : (
        <>
          <ShoppingBag className="size-4" /> Add to cart
        </>
      )}
    </Button>
  )
}
