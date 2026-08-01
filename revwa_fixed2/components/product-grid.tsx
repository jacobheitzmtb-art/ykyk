import { ProductCard } from '@/components/product-card'
import type { Product } from '@/lib/shopify'

export function ProductGrid({ products }: { products: Product[] }) {
  if (products.length === 0) {
    return (
      <div className="rounded-lg border border-dashed border-border bg-card/50 px-6 py-16 text-center">
        <p className="font-display text-lg font-semibold uppercase tracking-wide">
          No models available yet
        </p>
        <p className="mx-auto mt-2 max-w-md text-sm text-muted-foreground">
          The collection is being prepared. Once products are published to the store,
          they will appear here automatically.
        </p>
      </div>
    )
  }

  return (
    <div className="grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-4">
      {products.map((product) => (
        <ProductCard key={product.id} product={product} />
      ))}
    </div>
  )
}
