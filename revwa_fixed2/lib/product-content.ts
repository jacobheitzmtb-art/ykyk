import type {
  Cart,
  CartLine,
  Money,
  Product,
  ProductImage,
} from '@/lib/shopify-types'

export const LOCAL_CART_ID = 'local-preview-cart'
export const LOCAL_VARIANT_PREFIX = 'local-variant:'

const currencyCode = 'USD'
const fallbackCheckoutUrl = process.env.NEXT_PUBLIC_CHECKOUT_URL ?? ''

type ModelSpec = {
  label: string
  value: string
}

export type ProductStory = {
  handle: string
  eyebrow: string
  title: string
  shortTitle: string
  description: string
  price: string
  heroImage: ProductImage
  images: ProductImage[]
  specs: ModelSpec[]
  bullets: string[]
  badge: string
}

const commonDescription =
  'A 1:32 scale diecast metal sports car mounted inside a photo-frame style shadow box. Each piece combines collector-grade model detailing with a wall-ready display panel for a clean automotive art look.'

export const productFacts: ModelSpec[] = [
  { label: 'Scale', value: '1:32' },
  { label: 'Material', value: 'Alloy diecast metal' },
  { label: 'Display', value: '3D hanging shadow box' },
  { label: 'Package size', value: '34 x 28 x 12 cm' },
  { label: 'Package weight', value: '1.20 kg' },
]

const baseBullets = [
  'Durable diecast metal body with realistic trim, glass, wheels, and interior detail.',
  'Photo-frame display format works on a wall, shelf, office desk, or collector cabinet.',
  'Protective compact packaging is sized for easy storage, shipping, and gifting.',
]

function image(file: string, altText: string): ProductImage {
  return {
    url: file.startsWith('/') ? file : `/products/${file}`,
    altText,
    width: null,
    height: null,
  }
}

function money(amount: string): Money {
  return { amount, currencyCode }
}

export const productStories: ProductStory[] = [
  {
    handle: 'porsche-911-gt3-rsr-framed-model',
    eyebrow: 'Maisto - Martini livery',
    title: 'Porsche 911 GT3 RSR Framed 1:32 Model',
    shortTitle: '911 GT3 RSR',
    description: `${commonDescription} The Martini-striped Porsche is the hero piece of the collection, with a high-contrast black panel and race-spec data printed below the car.`,
    price: '49.99',
    heroImage: image(
      'porsche-911-gt3-rsr.png',
      'Porsche 911 GT3 RSR Martini framed 1:32 diecast model',
    ),
    images: [
      image('porsche-911-gt3-rsr.png', 'Porsche 911 GT3 RSR framed display'),
      image('/marketing/hero-porsche.png', 'Porsche framed model shown in real lighting'),
      image('/marketing/display-case.png', 'Porsche framed display shown in a glass case'),
    ],
    specs: [
      { label: 'Power', value: '650 PS' },
      { label: 'Torque', value: '800 Nm' },
      { label: 'Top speed', value: '330 km/h' },
      { label: '0-100 km/h', value: '2.7 s' },
      { label: 'Year', value: '2021' },
    ],
    bullets: [
      'Signature Martini stripes create a bold collector display.',
      'Shadow-box frame protects the model while keeping depth visible from the side.',
      ...baseBullets,
    ],
    badge: 'Best seller',
  },
  {
    handle: 'toyota-trueno-ae86-framed-model',
    eyebrow: 'Maisto - classic tuner icon',
    title: 'Toyota Trueno AE86 Framed 1:32 Model',
    shortTitle: 'Trueno AE86',
    description: `${commonDescription} A clean white AE86 layout with track-map artwork and classic monochrome striping for a subtle enthusiast display.`,
    price: '44.99',
    heroImage: image('toyota-trueno-ae86.png', 'Toyota Trueno AE86 framed 1:32 diecast model'),
    images: [image('toyota-trueno-ae86.png', 'Toyota Trueno AE86 framed display')],
    specs: [
      { label: 'Power', value: '240 PS' },
      { label: 'Torque', value: '155 Nm' },
      { label: 'Top speed', value: '180 km/h' },
      { label: '0-100 km/h', value: '8.4 s' },
      { label: 'Year', value: '1985' },
    ],
    bullets: baseBullets,
    badge: 'Classic',
  },
  {
    handle: 'lamborghini-lp780-4-framed-model',
    eyebrow: 'Maisto - green performance panel',
    title: 'Lamborghini LP 780-4 Framed 1:32 Model',
    shortTitle: 'LP 780-4',
    description: `${commonDescription} A bright green performance display with centered stripe graphics and sharp supercar proportions.`,
    price: '49.99',
    heroImage: image(
      'lamborghini-lp780-4.png',
      'Lamborghini LP 780-4 framed 1:32 diecast model',
    ),
    images: [image('lamborghini-lp780-4.png', 'Lamborghini LP 780-4 framed display')],
    specs: [
      { label: 'Power', value: '780 PS' },
      { label: 'Torque', value: '720 Nm' },
      { label: 'Top speed', value: '355 km/h' },
      { label: '0-100 km/h', value: '2.8 s' },
      { label: 'Year', value: '2022' },
    ],
    bullets: baseBullets,
    badge: 'Supercar',
  },
  {
    handle: 'chevrolet-camaro-ss-framed-model',
    eyebrow: 'Maisto - yellow SS display',
    title: 'Chevrolet Camaro SS Framed 1:32 Model',
    shortTitle: 'Camaro SS',
    description: `${commonDescription} The yellow Camaro SS panel brings muscle-car color and a strong vertical racing stripe into the frame.`,
    price: '44.99',
    heroImage: image('chevrolet-camaro-ss.png', 'Chevrolet Camaro SS framed 1:32 diecast model'),
    images: [image('chevrolet-camaro-ss.png', 'Chevrolet Camaro SS framed display')],
    specs: [
      { label: 'Power', value: '455 PS' },
      { label: 'Torque', value: '617 Nm' },
      { label: 'Top speed', value: '265 km/h' },
      { label: '0-100 km/h', value: '4.0 s' },
      { label: 'Year', value: '2017' },
    ],
    bullets: baseBullets,
    badge: 'Muscle',
  },
  {
    handle: 'lykan-hypersport-framed-model',
    eyebrow: 'Maisto - red hypercar panel',
    title: 'Lykan Hypersport Framed 1:32 Model',
    shortTitle: 'Lykan',
    description: `${commonDescription} A red-on-red hypercar display with a dramatic center stripe and angular bodywork.`,
    price: '49.99',
    heroImage: image('lykan-hypersport.png', 'Lykan Hypersport framed 1:32 diecast model'),
    images: [
      image('lykan-hypersport.png', 'Lykan Hypersport framed display'),
    ],
    specs: [
      { label: 'Power', value: '750 PS' },
      { label: 'Torque', value: '1000 Nm' },
      { label: 'Top speed', value: '395 km/h' },
      { label: '0-100 km/h', value: '2.8 s' },
      { label: 'Year', value: '2013' },
    ],
    bullets: baseBullets,
    badge: 'Hypercar',
  },
  {
    handle: 'bugatti-veyron-framed-model',
    eyebrow: 'Maisto - blue speed panel',
    title: 'Bugatti Veyron Framed 1:32 Model',
    shortTitle: 'Veyron',
    description: `${commonDescription} A bright blue display panel built around the Veyron silhouette and number graphic.`,
    price: '49.99',
    heroImage: image('bugatti-veyron.png', 'Bugatti Veyron framed 1:32 diecast model'),
    images: [image('bugatti-veyron.png', 'Bugatti Veyron framed display')],
    specs: [
      { label: 'Power', value: '1500 PS' },
      { label: 'Torque', value: '1600 Nm' },
      { label: 'Top speed', value: '420 km/h' },
      { label: '0-100 km/h', value: '2.5 s' },
      { label: 'Year', value: '2017' },
    ],
    bullets: baseBullets,
    badge: 'Collector',
  },
  {
    handle: 'shelby-gt500-framed-model',
    eyebrow: 'Maisto - orange GT500 panel',
    title: 'Shelby GT500 Framed 1:32 Model',
    shortTitle: 'Shelby GT500',
    description: `${commonDescription} The orange GT500 frame gives the collection a loud, graphic muscle-car option.`,
    price: '44.99',
    heroImage: image('shelby-gt500.png', 'Shelby GT500 framed 1:32 diecast model'),
    images: [image('shelby-gt500.png', 'Shelby GT500 framed display')],
    specs: [
      { label: 'Power', value: '760 PS' },
      { label: 'Torque', value: '847 Nm' },
      { label: 'Top speed', value: '290 km/h' },
      { label: '0-100 km/h', value: '3.5 s' },
      { label: 'Year', value: '2020' },
    ],
    bullets: baseBullets,
    badge: 'GT',
  },
  {
    handle: 'bmw-m8-gte-framed-model',
    eyebrow: 'Maisto - motorsport stripe panel',
    title: 'BMW M8 GTE Framed 1:32 Model',
    shortTitle: 'BMW M8 GTE',
    description: `${commonDescription} A white display panel with BMW M colors and race-car graphics for a crisp garage or office wall piece.`,
    price: '49.99',
    heroImage: image('bmw-m8-gte.png', 'BMW M8 GTE framed 1:32 diecast model'),
    images: [image('bmw-m8-gte.png', 'BMW M8 GTE framed display')],
    specs: [
      { label: 'Power', value: '625 PS' },
      { label: 'Torque', value: '750 Nm' },
      { label: 'Top speed', value: '311 km/h' },
      { label: '0-100 km/h', value: '3.2 s' },
      { label: 'Year', value: '2020' },
    ],
    bullets: baseBullets,
    badge: 'Race',
  },
  {
    handle: 'mercedes-amg-gt3-framed-model',
    eyebrow: 'Maisto - Gulf-inspired panel',
    title: 'Mercedes-AMG GT3 Framed 1:32 Model',
    shortTitle: 'AMG GT3',
    description: `${commonDescription} A pale blue and orange AMG GT3 display with a clean motorsport composition.`,
    price: '49.99',
    heroImage: image('amg-gt3-gulf.png', 'Mercedes-AMG GT3 framed 1:32 diecast model'),
    images: [image('amg-gt3-gulf.png', 'Mercedes-AMG GT3 framed display')],
    specs: [
      { label: 'Power', value: '730 PS' },
      { label: 'Torque', value: '800 Nm' },
      { label: 'Top speed', value: '326 km/h' },
      { label: '0-100 km/h', value: '3.2 s' },
      { label: 'Year', value: '2021' },
    ],
    bullets: baseBullets,
    badge: 'Track',
  },
  {
    handle: 'dodge-charger-1970-framed-model',
    eyebrow: 'Maisto - 1970 display',
    title: 'Dodge Charger 1970 Framed 1:32 Model',
    shortTitle: 'Charger 1970',
    description: `${commonDescription} A black Charger model set against a teal display panel for a vintage muscle-car finish.`,
    price: '44.99',
    heroImage: image('dodge-charger-1970.png', 'Dodge Charger 1970 framed 1:32 diecast model'),
    images: [image('dodge-charger-1970.png', 'Dodge Charger 1970 framed display')],
    specs: [
      { label: 'Power', value: '900 PS' },
      { label: 'Torque', value: '650 Nm' },
      { label: 'Top speed', value: '322 km/h' },
      { label: '0-100 km/h', value: '3.9 s' },
      { label: 'Year', value: '1970' },
    ],
    bullets: baseBullets,
    badge: 'Vintage',
  },
]

export const localProducts: Product[] = productStories.map((story) => ({
  id: `local-product:${story.handle}`,
  handle: story.handle,
  title: story.title,
  description: story.description,
  descriptionHtml: `<p>${story.description}</p>`,
  featuredImage: story.heroImage,
  images: story.images,
  priceRange: {
    minVariantPrice: money(story.price),
  },
  variants: [
    {
      id: `${LOCAL_VARIANT_PREFIX}${story.handle}`,
      title: 'Framed display',
      availableForSale: true,
      price: money(story.price),
    },
  ],
  tags: ['1:32 scale', 'diecast', 'framed display', story.badge],
  vendor: 'Maisto',
  availableForSale: true,
}))

export function getProductStory(handle: string): ProductStory | undefined {
  return productStories.find((story) => story.handle === handle)
}

// Maps each local car to the words that should identify it inside a Shopify
// product title, so the correct pre-loaded photos get attached to the
// matching Shopify listing regardless of exactly how the title is worded.
// Longer/more specific keywords are checked first so e.g. "gt3 rsr" wins
// over a bare "gt3" from a different car.
const imageMatchKeywords: Record<string, string[]> = {
  'porsche-911-gt3-rsr-framed-model': ['gt3 rsr', 'porsche 911', '911 gt3', 'porsche'],
  'toyota-trueno-ae86-framed-model': ['trueno', 'ae86', 'corolla gt-s', 'toyota'],
  'lamborghini-lp780-4-framed-model': ['lp780-4', 'lp 780', 'lp780', 'lamborghini'],
  'chevrolet-camaro-ss-framed-model': ['camaro ss', 'camaro', 'chevrolet'],
  'lykan-hypersport-framed-model': ['lykan hypersport', 'lykan'],
  'bugatti-veyron-framed-model': ['bugatti veyron', 'veyron', 'bugatti'],
  'shelby-gt500-framed-model': ['shelby gt500', 'gt500', 'shelby'],
  'bmw-m8-gte-framed-model': ['m8 gte', 'bmw m8', 'bmw'],
  'mercedes-amg-gt3-framed-model': ['amg gt3', 'mercedes-amg', 'mercedes'],
  'dodge-charger-1970-framed-model': ['charger 1970', '1970 charger', 'charger', 'dodge'],
}

function findLocalImageMatch(title: string): ProductStory | undefined {
  const normalizedTitle = title.toLowerCase()

  const candidates = productStories
    .flatMap((story) =>
      (imageMatchKeywords[story.handle] ?? []).map((keyword) => ({ story, keyword })),
    )
    .sort((a, b) => b.keyword.length - a.keyword.length)

  return candidates.find((c) => normalizedTitle.includes(c.keyword))?.story
}

export function getLocalImagesForTitle(
  title: string,
): { featuredImage: ProductImage; images: ProductImage[] } | null {
  const story = findLocalImageMatch(title)
  if (!story) return null
  return { featuredImage: story.heroImage, images: story.images }
}

export function getLocalProductByHandle(handle: string): Product | null {
  return localProducts.find((product) => product.handle === handle) ?? null
}

export function isLocalVariantId(id: string | null | undefined): id is string {
  return Boolean(id?.startsWith(LOCAL_VARIANT_PREFIX))
}

export function buildLocalCart(
  items: { merchandiseId: string; quantity: number }[],
): Cart {
  const lines = items
    .map((item): CartLine | null => {
      const product = localProducts.find((candidate) =>
        candidate.variants.some((variant) => variant.id === item.merchandiseId),
      )
      const variant = product?.variants.find((v) => v.id === item.merchandiseId)
      if (!product || !variant || item.quantity <= 0) return null

      const lineTotal = Number.parseFloat(variant.price.amount) * item.quantity

      return {
        id: `local-line:${item.merchandiseId}`,
        quantity: item.quantity,
        merchandise: {
          id: variant.id,
          title: variant.title,
          product: {
            handle: product.handle,
            title: product.title,
            featuredImage: product.featuredImage,
          },
          price: variant.price,
        },
        cost: {
          totalAmount: money(lineTotal.toFixed(2)),
        },
      }
    })
    .filter((line): line is CartLine => Boolean(line))

  const subtotal = lines.reduce(
    (sum, line) => sum + Number.parseFloat(line.cost.totalAmount.amount),
    0,
  )
  const totalQuantity = lines.reduce((sum, line) => sum + line.quantity, 0)

  return {
    id: LOCAL_CART_ID,
    checkoutUrl: fallbackCheckoutUrl,
    totalQuantity,
    cost: {
      subtotalAmount: money(subtotal.toFixed(2)),
      totalAmount: money(subtotal.toFixed(2)),
    },
    lines,
  }
}
