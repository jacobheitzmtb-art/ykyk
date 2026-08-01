import Image from 'next/image'
import Link from 'next/link'
import { ArrowUpRight } from 'lucide-react'
import { buttonVariants } from '@/components/ui/button'
import { cn } from '@/lib/utils'

export function Hero() {
  return (
    <section className="relative isolate overflow-hidden border-b border-white/10 bg-[#0b1016] text-slate-50">
      <Image
        src="/customer-photos/revwall-collection-hero-hq.png"
        alt="Six RevWall framed diecast models displayed together"
        fill
        priority
        sizes="100vw"
        className="object-cover object-[64%_center] sm:object-center"
      />

      <div className="absolute inset-0 bg-[#0b1016]/20 sm:hidden" />

      <div className="relative mx-auto flex min-h-[39rem] max-w-6xl flex-col justify-center px-4 py-12 sm:min-h-[38rem] sm:px-6 sm:py-16">
        <div className="max-w-xl">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-accent">
            RevWall / automotive objects
          </p>
          <h1 className="mt-4 max-w-lg font-display text-4xl font-bold leading-[1.04] tracking-tight text-balance text-white sm:text-5xl lg:text-6xl">
            Framed diecast, made for your wall.
          </h1>
          <p className="mt-5 max-w-md text-base leading-relaxed text-slate-200 sm:text-lg">
            RevWall pairs detailed 1:32 scale cars with graphic shadow-box frames for a clean, collector-grade display.
          </p>
        </div>

        <div className="mt-10 flex flex-col gap-4">
          <div className="flex flex-wrap items-center gap-3">
            <Link
              href="/#collection"
              className={cn(
                buttonVariants({ size: 'lg' }),
                'bg-white text-[#0b1016] hover:bg-slate-200',
              )}
            >
              Shop the collection
              <ArrowUpRight className="size-4" />
            </Link>
            <Link
              href="/#details"
              className={cn(
                buttonVariants({ variant: 'outline', size: 'lg' }),
                'border-white/30 bg-white/10 text-white hover:bg-white/20 hover:text-white',
              )}
            >
              Why RevWall
            </Link>
          </div>
          <p className="hidden max-w-xs text-sm leading-relaxed text-slate-300 sm:block">
            1:32 scale diecast alloy models, presented in wall-ready frames.
          </p>
        </div>
      </div>
    </section>
  )
}
