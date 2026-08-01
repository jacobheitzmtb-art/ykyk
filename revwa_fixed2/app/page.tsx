import Image from 'next/image'
import Link from 'next/link'
import { CheckCircle2, PackageCheck, Ruler, ShieldCheck } from 'lucide-react'
import { Hero } from '@/components/hero'
import { ProductGrid } from '@/components/product-grid'
import { Reviews } from '@/components/reviews'
import { buttonVariants } from '@/components/ui/button'
import { productFacts, productStories } from '@/lib/product-content'
import { getProducts } from '@/lib/shopify'
import { cn } from '@/lib/utils'

export const dynamic = 'force-dynamic'

export default async function HomePage() {
  const products = await getProducts()
  const featured = productStories[0]

  return (
    <>
      <Hero />

      <section id="collection" className="mx-auto max-w-6xl px-4 py-16 sm:px-6 md:py-24">
        <div className="mb-9 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-accent">
              The collection
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight md:text-5xl">
              Find your wall piece.
            </h2>
            <p className="mt-3 max-w-2xl leading-relaxed text-muted-foreground">
              Choose a photo-frame version model car with a printed spec panel,
              metal car body, and wall-ready display frame. Each option is built
              to look clean in a bedroom, office, gaming setup, or collector case.
            </p>
          </div>
          <Link
            href="/products"
            className={cn(buttonVariants({ variant: 'outline' }), 'w-fit')}
          >
            View all models
          </Link>
        </div>

        <ProductGrid products={products} />
      </section>

      <section id="about" className="border-y border-border bg-secondary/35">
        <div className="mx-auto grid max-w-6xl gap-10 px-4 py-14 sm:px-6 md:grid-cols-[0.92fr_1.08fr] md:items-center md:py-20">
          <div>
            <p className="font-display text-xs font-semibold uppercase tracking-[0.24em] text-accent">
              Built to display
            </p>
            <h2 className="mt-2 font-display text-3xl font-semibold uppercase tracking-tight md:text-4xl">
              More than a shelf model
            </h2>
            <p className="mt-4 leading-relaxed text-muted-foreground">
              The car is mounted to a graphic backplate inside a deep frame, so it
              reads like a piece of motorsport wall art instead of loose desk
              clutter. The mix of diecast metal detail and clean frame graphics
              makes it easy to gift, hang, or style in a display cabinet.
            </p>
            <ul className="mt-7 space-y-3 text-sm">
              {[
                'Hanging painting collection format with a 3D car centerpiece.',
                'Realistic model details for car enthusiasts and collectors.',
                'Compact packaging keeps the display protected during shipping.',
              ].map((item) => (
                <li key={item} className="flex gap-3">
                  <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-accent" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="grid gap-4 sm:grid-cols-[0.78fr_1fr]">
            <div className="relative aspect-[4/5] overflow-hidden rounded-lg border border-border bg-card">
              <Image
                src="/marketing/hero-porsche.png"
                alt="Porsche 911 GT3 RSR model with opening doors"
                fill
                sizes="(max-width: 768px) 100vw, 310px"
                className="object-cover"
              />
            </div>
            <div className="relative aspect-[4/5] overflow-hidden rounded-lg border border-border bg-card sm:mt-10">
              <Image
                src="/customer-photos/revwall-collection-hero.png"
                alt="Six framed RevWall diecast displays"
                fill
                sizes="(max-width: 768px) 100vw, 390px"
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      <section id="details" className="mx-auto max-w-6xl px-4 py-14 sm:px-6 md:py-20">
        <div className="grid gap-10 lg:grid-cols-[0.86fr_1.14fr] lg:items-start">
          <div>
            <p className="font-display text-xs font-semibold uppercase tracking-[0.24em] text-accent">
              Product details
            </p>
            <h2 className="mt-2 font-display text-3xl font-semibold uppercase tracking-tight md:text-4xl">
              Ready for gifting and display
            </h2>
            <p className="mt-4 leading-relaxed text-muted-foreground">
              Every framed model is selected around the same core promise:
              metal construction, precise sports-car styling, a display-ready
              frame, and packaging that is simple to store or ship.
            </p>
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
        </div>

        <div className="mt-12 grid gap-4 md:grid-cols-3">
          {[
            {
              icon: Ruler,
              title: 'Consistent scale',
              body: 'The 1:32 size gives each display presence without needing a large wall or shelf.',
            },
            {
              icon: ShieldCheck,
              title: 'Collector feel',
              body: 'Diecast metal weight and crisp printed graphics make the piece feel premium in hand.',
            },
            {
              icon: PackageCheck,
              title: 'Easy handling',
              body: 'At about 1.20 kg packed, it is simple to store, ship, wrap, or carry as a gift.',
            },
          ].map((item) => (
            <article key={item.title} className="rounded-lg border border-border bg-card p-5">
              <item.icon className="size-5 text-accent" aria-hidden="true" />
              <h3 className="mt-4 font-display text-base font-semibold uppercase tracking-wide">
                {item.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                {item.body}
              </p>
            </article>
          ))}
        </div>
      </section>

      <section className="border-y border-border bg-primary text-primary-foreground">
        <div className="mx-auto grid max-w-6xl gap-8 px-4 py-12 sm:px-6 md:grid-cols-[1fr_1.2fr] md:items-center">
          <div>
            <p className="font-display text-xs font-semibold uppercase tracking-[0.24em] text-accent">
              Featured model
            </p>
            <h2 className="mt-2 font-display text-3xl font-semibold uppercase tracking-tight">
              {featured.shortTitle}
            </h2>
            <p className="mt-3 leading-relaxed text-primary-foreground/72">
              The Martini Porsche shows the product at its best: bold graphics,
              top-down diecast detail, printed performance specs, and a frame
              that looks sharp on the wall.
            </p>
            <Link
              href={`/products/${featured.handle}`}
              className={cn(
                buttonVariants(),
                'mt-7 bg-accent text-accent-foreground hover:bg-accent/90',
              )}
            >
              View Porsche model
            </Link>
          </div>
          <div className="relative aspect-[16/10] overflow-hidden rounded-lg border border-primary-foreground/15 bg-primary-foreground/5">
            <Image
              src="/products/porsche-911-gt3-rsr.png"
              alt="Porsche 911 GT3 RSR framed model"
              fill
              sizes="(max-width: 768px) 100vw, 640px"
              className="object-contain"
            />
          </div>
        </div>
      </section>

      <Reviews />

      <section id="faq" className="mx-auto max-w-6xl px-4 py-14 sm:px-6 md:py-20">
        <div className="max-w-2xl">
          <p className="font-display text-xs font-semibold uppercase tracking-[0.24em] text-accent">
            Quick answers
          </p>
          <h2 className="mt-2 font-display text-3xl font-semibold uppercase tracking-tight">
            What buyers usually ask
          </h2>
        </div>
        <div className="mt-8 grid gap-px overflow-hidden rounded-lg border border-border bg-border md:grid-cols-2">
          {[
            [
              'Can it hang on a wall?',
              'Yes. The product is designed as a hanging photo-frame style display, so it works as wall decor or shelf decor.',
            ],
            [
              'Is it a toy?',
              'It is best treated as a collectible display model with delicate presentation details.',
            ],
            [
              'What is it made from?',
              'The car uses alloy diecast metal construction with detailed trim inside a framed display.',
            ],
            [
              'How big is the package?',
              'The packed size is 34 x 28 x 12 cm with an estimated packed weight of 1.20 kg.',
            ],
          ].map(([question, answer]) => (
            <article key={question} className="bg-card p-6">
              <h3 className="font-display text-base font-semibold uppercase tracking-wide">
                {question}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                {answer}
              </p>
            </article>
          ))}
        </div>
      </section>
    </>
  )
}
