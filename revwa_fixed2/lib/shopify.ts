import 'server-only'
import type {
  Cart,
  CartLine,
  Product,
  ProductImage,
  ProductVariant,
} from '@/lib/shopify-types'
import {
  getLocalImagesForTitle,
  getLocalProductByHandle,
  localProducts,
} from '@/lib/product-content'

export type {
  Money,
  ProductImage,
  ProductVariant,
  Product, 
  CartLine,
  Cart,
} from '@/lib/shopify-types'
export { formatMoney } from '@/lib/shopify-types'

const API_VERSION = '2025-07'

const domain = process.env.SHOPIFY_STORE_DOMAIN

const token = process.env.SHOPIFY_STOREFRONT_ACCESS_TOKEN

const endpoint = domain ? `https://${domain}/api/${API_VERSION}/graphql.json` : ''
export const isShopifyConfigured = Boolean(endpoint && token)

// Only products in this Shopify collection are pulled onto the site.
// Shopify auto-generates the handle from the collection title ("RevWall" -> "revwall").
// Override with SHOPIFY_COLLECTION_HANDLE in your env if your collection's handle differs.
const COLLECTION_HANDLE = process.env.SHOPIFY_COLLECTION_HANDLE || 'revwall'

async function shopifyFetch<T>(
  query: string,
  variables: Record<string, unknown> = {},
  cache: RequestCache = 'no-store',
): Promise<T> {
  if (!endpoint || !token) {
    throw new Error('Shopify environment variables are not configured.')
  }

  const res = await fetch(endpoint, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'X-Shopify-Storefront-Access-Token': token,
    },
    body: JSON.stringify({ query, variables }),
    cache,
  })

  const json = await res.json()

  if (!res.ok || json.errors) {
    throw new Error(
      `Shopify error: ${res.status} ${JSON.stringify(json.errors ?? json)}`,
    )
  }

  return json.data as T
}

const PRODUCT_FRAGMENT = /* GraphQL */ `
  fragment ProductFields on Product {
    id
    handle
    title
    description
    descriptionHtml
    vendor
    tags
    availableForSale
    collections(first: 10) {
      edges {
        node {
          handle
        }
      }
    }
    featuredImage {
      url
      altText
      width
      height
    }
    images(first: 8) {
      edges {
        node {
          url
          altText
          width
          height
        }
      }
    }
    priceRange {
      minVariantPrice {
        amount
        currencyCode
      }
    }
    variants(first: 10) {
      edges {
        node {
          id
          title
          availableForSale
          price {
            amount
            currencyCode
          }
        }
      }
    }
  }
`

type RawProduct = Omit<Product, 'images' | 'variants'> & {
  images: { edges: { node: ProductImage }[] }
  variants: { edges: { node: ProductVariant }[] }
  collections: { edges: { node: { handle: string } }[] }
}

function productInCollection(p: RawProduct, handle: string): boolean {
  return p.collections.edges.some((e) => e.node.handle === handle)
}

function normalizeProduct(p: RawProduct | null): Product | null {
  if (!p) return null
  const { collections, ...rest } = p
  const product: Product = {
    ...rest,
    images: p.images.edges.map((e) => e.node),
    variants: p.variants.edges.map((e) => e.node),
  }

  // Swap in the local product photos whenever the title matches a known
  // car, so listings always show the correct pre-loaded photo for that car
  // instead of whatever image happens to be on the Shopify product.
  const localImages = getLocalImagesForTitle(product.title)
  if (localImages) {
    product.featuredImage = localImages.featuredImage
    product.images = localImages.images
  }

  return product
}

export async function getProducts(first = 24): Promise<Product[]> {
  if (!isShopifyConfigured) {
    return localProducts.slice(0, first)
  }

  try {
    const data = await shopifyFetch<{
      collectionByHandle: { products: { edges: { node: RawProduct }[] } } | null
    }>(
      /* GraphQL */ `
        ${PRODUCT_FRAGMENT}
        query CollectionProducts($handle: String!, $first: Int!) {
          collectionByHandle(handle: $handle) {
            products(first: $first, sortKey: TITLE) {
              edges {
                node {
                  ...ProductFields
                }
              }
            }
          }
        }
      `,
      { handle: COLLECTION_HANDLE, first },
      'no-store',
    )

    if (!data.collectionByHandle) {
      // Collection handle didn't match anything in Shopify - fall back to
      // local placeholder products rather than showing the whole catalog.
      return localProducts.slice(0, first)
    }

    return data.collectionByHandle.products.edges
      .map((e) => normalizeProduct(e.node))
      .filter((p): p is Product => Boolean(p))
  } catch {
    return localProducts.slice(0, first)
  }
}

export async function getProductByHandle(handle: string): Promise<Product | null> {
  if (!isShopifyConfigured) {
    return getLocalProductByHandle(handle)
  }

  try {
    const data = await shopifyFetch<{ product: RawProduct | null }>(
      /* GraphQL */ `
        ${PRODUCT_FRAGMENT}
        query Product($handle: String!) {
          product(handle: $handle) {
            ...ProductFields
          }
        }
      `,
      { handle },
      'no-store',
    )
    if (!data.product || !productInCollection(data.product, COLLECTION_HANDLE)) {
      return getLocalProductByHandle(handle)
    }

    return normalizeProduct(data.product) ?? getLocalProductByHandle(handle)
  } catch {
    return getLocalProductByHandle(handle)
  }
}

const CART_FRAGMENT = /* GraphQL */ `
  fragment CartFields on Cart {
    id
    checkoutUrl
    totalQuantity
    cost {
      subtotalAmount {
        amount
        currencyCode
      }
      totalAmount {
        amount
        currencyCode
      }
    }
    lines(first: 50) {
      edges {
        node {
          id
          quantity
          cost {
            totalAmount {
              amount
              currencyCode
            }
          }
          merchandise {
            ... on ProductVariant {
              id
              title
              price {
                amount
                currencyCode
              }
              product {
                handle
                title
                featuredImage {
                  url
                  altText
                  width
                  height
                }
              }
            }
          }
        }
      }
    }
  }
`

type RawCart = Omit<Cart, 'lines'> & {
  lines: { edges: { node: CartLine }[] }
}

function normalizeCart(c: RawCart | null): Cart | null {
  if (!c) return null
  return { ...c, lines: c.lines.edges.map((e) => e.node) }
}

export async function createCart(): Promise<Cart> {
  const data = await shopifyFetch<{ cartCreate: { cart: RawCart } }>(
    /* GraphQL */ `
      ${CART_FRAGMENT}
      mutation CartCreate {
        cartCreate {
          cart {
            ...CartFields
          }
        }
      }
    `,
  )
  return normalizeCart(data.cartCreate.cart)!
}

export async function getCart(cartId: string): Promise<Cart | null> {
  const data = await shopifyFetch<{ cart: RawCart | null }>(
    /* GraphQL */ `
      ${CART_FRAGMENT}
      query Cart($cartId: ID!) {
        cart(id: $cartId) {
          ...CartFields
        }
      }
    `,
    { cartId },
  )
  return normalizeCart(data.cart)
}

export async function addToCart(
  cartId: string,
  merchandiseId: string,
  quantity = 1,
): Promise<Cart> {
  const data = await shopifyFetch<{ cartLinesAdd: { cart: RawCart } }>(
    /* GraphQL */ `
      ${CART_FRAGMENT}
      mutation CartLinesAdd($cartId: ID!, $lines: [CartLineInput!]!) {
        cartLinesAdd(cartId: $cartId, lines: $lines) {
          cart {
            ...CartFields
          }
        }
      }
    `,
    { cartId, lines: [{ merchandiseId, quantity }] },
  )
  return normalizeCart(data.cartLinesAdd.cart)!
}

export async function updateCartLine(
  cartId: string,
  lineId: string,
  quantity: number,
): Promise<Cart> {
  const data = await shopifyFetch<{ cartLinesUpdate: { cart: RawCart } }>(
    /* GraphQL */ `
      ${CART_FRAGMENT}
      mutation CartLinesUpdate($cartId: ID!, $lines: [CartLineUpdateInput!]!) {
        cartLinesUpdate(cartId: $cartId, lines: $lines) {
          cart {
            ...CartFields
          }
        }
      }
    `,
    { cartId, lines: [{ id: lineId, quantity }] },
  )
  return normalizeCart(data.cartLinesUpdate.cart)!
}

export async function removeFromCart(cartId: string, lineId: string): Promise<Cart> {
  const data = await shopifyFetch<{ cartLinesRemove: { cart: RawCart } }>(
    /* GraphQL */ `
      ${CART_FRAGMENT}
      mutation CartLinesRemove($cartId: ID!, $lineIds: [ID!]!) {
        cartLinesRemove(cartId: $cartId, lineIds: $lineIds) {
          cart {
            ...CartFields
          }
        }
      }
    `,
    { cartId, lineIds: [lineId] },
  )
  return normalizeCart(data.cartLinesRemove.cart)!
}
