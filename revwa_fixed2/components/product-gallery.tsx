'use client'

import Image from 'next/image'
import { useState } from 'react'
import { cn } from '@/lib/utils'
import type { ProductImage } from '@/lib/shopify-types'

export function ProductGallery({
  images,
  title,
}: {
  images: ProductImage[]
  title: string
}) {
  const [active, setActive] = useState(0)
  const main = images[active] ?? images[0]

  return (
    <div className="flex flex-col gap-4">
      <div className="relative aspect-[3/4] w-full overflow-hidden rounded-lg border border-border bg-card">
        {main ? (
          <Image
            src={main.url || '/placeholder.svg'}
            alt={main.altText ?? title}
            fill
            priority
            sizes="(max-width: 768px) 100vw, 500px"
            className="object-contain"
          />
        ) : (
          <div className="flex h-full items-center justify-center text-muted-foreground">
            No image
          </div>
        )}
      </div>

      {images.length > 1 && (
        <div className="grid grid-cols-5 gap-3">
          {images.map((img, i) => (
            <button
              key={img.url + i}
              type="button"
              onClick={() => setActive(i)}
              aria-label={`View image ${i + 1}`}
              aria-current={i === active}
              className={cn(
                'relative aspect-square overflow-hidden rounded-md border bg-card transition',
                i === active
                  ? 'border-accent ring-1 ring-accent'
                  : 'border-border hover:border-muted-foreground',
              )}
            >
              <Image
                src={img.url || '/placeholder.svg'}
                alt={img.altText ?? `${title} thumbnail ${i + 1}`}
                fill
                sizes="100px"
                className="object-cover"
              />
            </button>
          ))}
        </div>
      )}
    </div>
  )
}
