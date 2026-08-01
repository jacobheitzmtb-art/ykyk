import Link from 'next/link'
import { ChevronLeft } from 'lucide-react'
import { ProductGrid } from '@/components/product-grid'
import { getProducts } from '@/lib/shopify'

export const dynamic = 'force-dynamic'

export const metadata = {
  title: 'All Framed Model Cars | RevWall',
  description:
    'Shop 1:32 scale diecast metal sports car models mounted inside hanging display frames.',
}

export default async function ProductsPage() {
  const products = await getProducts()

  return (
    <main className="mx-auto max-w-6xl px-4 py-10 sm:px-6 md:py-14">
      <Link
        href="/"
        className="mb-8 inline-flex items-center gap-1 text-sm text-muted-foreground transition hover:text-foreground"
      >
        <ChevronLeft className="size-4" />
        Home
      </Link>

      <div className="mb-9 max-w-3xl">
        <p className="font-display text-xs font-semibold uppercase tracking-[0.24em] text-accent">
          All models
        </p>
        <h1 className="mt-2 font-display text-4xl font-semibold uppercase leading-tight tracking-tight md:text-5xl">
          The framed collection
        </h1>
        <p className="mt-3 leading-relaxed text-muted-foreground">
          Browse every available 1:32 alloy display model. Each piece combines a
          diecast sports car with a graphic performance panel and a hanging
          photo-frame display.
        </p>
      </div>

      <ProductGrid products={products} />
    </main>
  )
}
