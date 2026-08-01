import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import { CartProvider } from '@/components/cart/cart-provider'
import { CartSheet } from '@/components/cart/cart-sheet'
import { SiteFooter } from '@/components/site-footer'
import { SiteHeader } from '@/components/site-header'
import './globals.css'

export const metadata: Metadata = {
  title: 'RevWall | Framed 1:32 Scale Model Cars',
  description:
    'Premium 1:32 scale diecast metal model cars presented as framed 3D wall art. Collectible Maisto craftsmanship for enthusiasts and gift-givers.',
  metadataBase: new URL('https://revwall.vercel.app'),
  openGraph: {
    title: 'RevWall | Framed 1:32 Scale Model Cars',
    description:
      'Premium 1:32 scale diecast metal model cars presented as framed 3D wall art.',
    images: ['/products/porsche-911-gt3-rsr.png'],
  },
}

export const viewport: Viewport = {
  colorScheme: 'dark',
  themeColor: '#0b1016',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className="dark bg-background">
      <body className="font-sans antialiased">
        <CartProvider>
          <div className="flex min-h-dvh flex-col">
            <SiteHeader />
            <main className="flex-1">{children}</main>
            <SiteFooter />
          </div>
          <CartSheet />
        </CartProvider>
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
