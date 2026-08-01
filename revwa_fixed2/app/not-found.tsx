import Link from 'next/link'
import { buttonVariants } from '@/components/ui/button'
import { cn } from '@/lib/utils'

export default function NotFound() {
  return (
    <main className="mx-auto flex min-h-[60dvh] max-w-3xl flex-col items-center justify-center px-4 py-20 text-center sm:px-6">
      <p className="font-display text-xs font-semibold uppercase tracking-[0.24em] text-accent">
        Page not found
      </p>
      <h1 className="mt-3 font-display text-4xl font-semibold uppercase tracking-tight md:text-5xl">
        This model is off the wall
      </h1>
      <p className="mt-4 max-w-xl leading-relaxed text-muted-foreground">
        The page you are looking for is not available. Head back to the framed
        model collection to keep browsing.
      </p>
      <Link href="/products" className={cn(buttonVariants(), 'mt-8')}>
        View all models
      </Link>
    </main> 
  )
}
