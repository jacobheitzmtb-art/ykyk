import Image from 'next/image'
import Link from 'next/link'
import { ArrowUpRight } from 'lucide-react'
import { formatMoney, type Product } from '@/lib/shopify'

export function ProductCard({ product }: { product: Product }) {
  const badge = product.tags[product.tags.length - 1] ?? 'Framed display'
  const imageSrc = product.featuredImage?.url ?? '/placeholder.svg'

  return (
    <Link
      href={`/products/${product.handle}`}
      aria-label={`View ${product.title}`}
      className="group flex min-w-0 flex-col overflow-hidden rounded-lg border border-border bg-card transition-all hover:-translate-y-0.5 hover:border-accent/60 hover:shadow-xl"
    >
      <div className="relative aspect-[3/4] overflow-hidden bg-secondary/50">
        {imageSrc ? (
          <Image
            src={imageSrc}
            alt={product.title}
            fill
            sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
            className="object-cover transition-transform duration-500 group-hover:scale-105"
          />
        ) : (
          <div className="flex h-full items-center justify-center text-muted-foreground">
            No image
          </div>
        )}
        <span className="absolute left-3 top-3 rounded-sm bg-background/90 px-2 py-1 text-[10px] font-semibold uppercase tracking-wider text-foreground shadow-sm">
          {badge}
        </span>
        {!product.availableForSale && (
          <span className="absolute right-3 top-3 rounded-sm bg-foreground/85 px-2 py-1 text-[10px] font-semibold uppercase tracking-wider text-background">
            Sold out
          </span>
        )}
      </div>
      <div className="flex flex-1 flex-col p-4">
        <p className="text-[11px] font-semibold uppercase tracking-widest text-muted-foreground">
          {product.vendor || 'Maisto'}
        </p>
        <h3 className="mt-2 min-h-10 font-display text-sm font-semibold uppercase leading-tight tracking-wide text-foreground text-balance sm:text-base">
          {product.title}
        </h3>
        <div className="mt-auto flex items-center justify-between gap-3 pt-4">
          <span className="text-sm font-semibold tabular-nums text-foreground">
            {formatMoney(product.priceRange.minVariantPrice)}
          </span>
          <span className="inline-flex size-8 items-center justify-center rounded-md bg-secondary text-foreground transition-colors group-hover:bg-accent group-hover:text-accent-foreground">
            <ArrowUpRight className="size-4" aria-hidden="true" />
          </span>
        </div>
      </div>
    </Link>
  )
}
