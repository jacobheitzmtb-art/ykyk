import Link from 'next/link'

export function SiteFooter() {
  return (
    <footer className="border-t border-border bg-secondary/45">
      <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
        <div className="grid gap-10 md:grid-cols-[1.25fr_1fr_1fr_1fr]">
          <div className="max-w-sm">
            <Link
              href="/"
              className="font-display text-xl font-bold tracking-[0.04em]"
            >
              Rev<span className="text-accent">Wall</span>
            </Link>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
              Premium 1:32 scale alloy model cars presented as framed 3D wall art
              for collectors, car fans, and gift buyers.
            </p>
          </div>

          <div>
            <h3 className="font-display text-xs font-semibold uppercase tracking-wider text-foreground">
              Shop
            </h3>
            <ul className="mt-4 space-y-2 text-sm text-muted-foreground">
              <li>
                <Link href="/#collection" className="hover:text-foreground">
                  Featured collection
                </Link>
              </li>
              <li>
                <Link href="/products" className="hover:text-foreground">
                  All models
                </Link>
              </li>
              <li>
                <Link href="/#faq" className="hover:text-foreground">
                  FAQ
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-display text-xs font-semibold uppercase tracking-wider text-foreground">
              Specs
            </h3>
            <ul className="mt-4 space-y-2 text-sm text-muted-foreground">
              <li>1:32 scale</li>
              <li>Alloy diecast metal</li>
              <li>3D hanging frame</li>
              <li>Detailed trim and interior</li>
            </ul>
          </div>

          <div>
            <h3 className="font-display text-xs font-semibold uppercase tracking-wider text-foreground">
              Packaging
            </h3>
            <ul className="mt-4 space-y-2 text-sm text-muted-foreground">
              <li>34 x 28 x 12 cm</li>
              <li>1.20 kg packed weight</li>
              <li>Gift-ready presentation</li>
              <li>Protected for shipping</li>
            </ul>
          </div>
        </div>

        <div className="mt-12 border-t border-border pt-6 text-xs text-muted-foreground">
          &copy; {new Date().getFullYear()} RevWall. All rights reserved.
        </div>
      </div>
    </footer>
  )
}
