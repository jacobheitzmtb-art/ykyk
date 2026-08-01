export type Money = {
  amount: string
  currencyCode: string
}

export type ProductImage = {
  url: string
  altText: string | null
  width: number | null
  height: number | null
}

export type ProductVariant = {
  id: string
  title: string
  availableForSale: boolean
  price: Money
}

export type Product = {
  id: string
  handle: string
  title: string
  description: string
  descriptionHtml: string
  featuredImage: ProductImage | null
  images: ProductImage[]
  priceRange: { minVariantPrice: Money }
  variants: ProductVariant[]
  tags: string[]
  vendor: string
  availableForSale: boolean
}

export type CartLine = {
  id: string
  quantity: number
  merchandise: {
    id: string
    title: string
    product: {
      handle: string
      title: string
      featuredImage: ProductImage | null
    }
    price: Money
  }
  cost: { totalAmount: Money }
}

export type Cart = {
  id: string
  checkoutUrl: string
  totalQuantity: number
  cost: {
    subtotalAmount: Money
    totalAmount: Money
  }
  lines: CartLine[]
}

export function formatMoney(money: Money): string {
  const amount = Number.parseFloat(money.amount)
  try {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: money.currencyCode,
      minimumFractionDigits: amount % 1 === 0 ? 0 : 2,
    }).format(amount)
  } catch {
    return `${money.amount} ${money.currencyCode}`
  }
}
