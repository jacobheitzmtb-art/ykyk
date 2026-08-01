import Link from 'next/link'
import { notFound } from 'next/navigation'
import { CheckCircle2, ChevronLeft, PackageCheck } from 'lucide-react'
import { AddToCartButton } from '@/components/add-to-cart-button'
import { ProductGallery } from '@/components/product-gallery'
import { ProductGrid } from '@/components/product-grid'
import {
  getProductStory,
  localProducts,
  productFacts,
} from '@/lib/product-content'
import { formatMoney, getProductByHandle } from '@/lib/shopify'

export const dynamic = 'force-dynamic'

export async function generateMetadata({
  params,
}: {
  params: Promise<{ handle: string }>
}) {
  const { handle } = await params
  const story = getProductStory(handle)

  return {
    title: story ? `${story.title} | RevWall` : 'Framed Model Car | RevWall',
    description:
      story?.description ??
      'Shop 1:32 scale diecast metal sports car models mounted in hanging display frames.',
  }
}

export default async function ProductPage({
  params,
}: {
  params: Promise<{ handle: string }>
}) {
  const { handle } = await params

  let product = null
  try {
    product = await getProductByHandle(handle)
  } catch {
    notFound()
  }
  if (!product) notFound()

  const story = getProductStory(product.handle)
  const variant = product.variants[0]
  const galleryImages =
    product.images.length > 0
      ? product.images
      : product.featuredImage
        ? [product.featuredImage]
        : []
  const related = story
    ? localProducts
        .filter((candidate) => candidate.handle !== product.handle)
        .slice(0, 4)
    : []
  const description = story?.description || product.description
  const modelSpecs = story?.specs ?? []
  const bullets =
    story?.bullets ??
    [
      'Durable diecast metal body with realistic sports-car detailing.',
      '3D hanging photo-frame display for wall, shelf, or office styling.',
      'Compact protective packaging designed for shipping and gifting.',
    ]

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 md:py-12">
      <Link
        href="/products"
        className="mb-6 inline-flex items-center gap-1 text-sm text-muted-foreground transition hover:text-foreground"
      >
        <ChevronLeft className="size-4" />
        Back to collection
      </Link>

      <div className="grid gap-10 lg:grid-cols-[1.04fr_0.96fr]">
        <ProductGallery images={galleryImages} title={product.title} />

        <div className="flex flex-col gap-7">
          <div>
            <p className="font-display text-xs font-semibold uppercase tracking-[0.24em] text-accent">
              {story?.eyebrow || `${product.vendor || 'Maisto'} - 1:32 scale`}
            </p>
            <h1 className="mt-2 font-display text-4xl font-semibold uppercase leading-tight tracking-tight text-balance md:text-5xl">
              {product.title}
            </h1>
            <p className="mt-4 text-3xl font-semibold tabular-nums">
              {formatMoney(product.priceRange.minVariantPrice)}
            </p>
          </div>

          {description && (
            <p className="text-base leading-relaxed text-muted-foreground">
              {description}
            </p>
          )}

          <AddToCartButton
            variantId={variant?.id ?? ''}
            available={product.availableForSale && Boolean(variant?.availableForSale)}
          />

          <ul className="space-y-3 text-sm">
            {bullets.map((item) => (
              <li key={item} className="flex gap-3">
                <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-accent" />
                <span>{item}</span>
              </li>
            ))}
          </ul>

          {modelSpecs.length > 0 && (
            <dl className="grid grid-cols-2 gap-px overflow-hidden rounded-lg border border-border bg-border text-sm sm:grid-cols-5">
              {modelSpecs.map((spec) => (
                <div key={spec.label} className="bg-card px-4 py-3">
                  <dt className="text-[11px] uppercase tracking-widest text-muted-foreground">
                    {spec.label}
                  </dt>
                  <dd className="mt-1 font-semibold">{spec.value}</dd>
                </div>
              ))}
            </dl>
          )}

          <div className="rounded-lg border border-border bg-secondary/45 p-5">
            <div className="flex items-start gap-3">
              <PackageCheck className="mt-0.5 size-5 shrink-0 text-accent" />
              <div>
                <h2 className="font-display text-sm font-semibold uppercase tracking-wide">
                  Protected, gift-ready packaging
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  Ships in compact packaging measuring 34 x 28 x 12 cm with an
                  estimated packed weight of 1.20 kg.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <section className="mt-14 border-t border-border pt-12 md:mt-20">
        <div className="mb-7 max-w-2xl">
          <p className="font-display text-xs font-semibold uppercase tracking-[0.24em] text-accent">
            At a glance
          </p>
          <h2 className="mt-2 font-display text-3xl font-semibold uppercase tracking-tight">
            Product specifications
          </h2>
        </div>
        <dl className="grid gap-px overflow-hidden rounded-lg border border-border bg-border sm:grid-cols-2 lg:grid-cols-3">
          {productFacts.map((fact) => (
            <div key={fact.label} className="bg-card p-5">
              <dt className="text-xs uppercase tracking-widest text-muted-foreground">
                {fact.label}
              </dt>
              <dd className="mt-2 font-display text-xl font-semibold uppercase">
                {fact.value}
              </dd>
            </div>
          ))}
        </dl>
      </section>

      {related.length > 0 && (
        <section className="mt-14 border-t border-border pt-12 md:mt-20">
          <div className="mb-7">
            <p className="font-display text-xs font-semibold uppercase tracking-[0.24em] text-accent">
              More models
            </p>
            <h2 className="mt-2 font-display text-3xl font-semibold uppercase tracking-tight">
              Complete the wall
            </h2>
          </div>
          <ProductGrid products={related} />
        </section>
      )}
    </div>
  )
}
