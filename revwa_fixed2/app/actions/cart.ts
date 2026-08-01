'use server'

import { cookies } from 'next/headers'
import {
  addToCart,
  createCart,
  getCart,
  removeFromCart,
  updateCartLine,
  type Cart,
} from '@/lib/shopify'

const CART_COOKIE = 'cartId'

async function resolveCart(): Promise<Cart | null> {
  const store = await cookies()
  const cartId = store.get(CART_COOKIE)?.value
  if (!cartId) return null
  try {
    return await getCart(cartId)
  } catch {
    return null
  }
}

async function ensureCart(): Promise<Cart> {
  const existing = await resolveCart()
  if (existing) return existing
  const cart = await createCart()
  const store = await cookies()
  store.set(CART_COOKIE, cart.id, {
    httpOnly: true,
    sameSite: 'lax',
    secure: true,
    path: '/',
    maxAge: 60 * 60 * 24 * 30,
  })
  return cart
}

export async function getCartAction(): Promise<Cart | null> {
  return resolveCart()
}

export async function addItemAction(
  merchandiseId: string,
  quantity = 1,
): Promise<Cart | null> {
  try {
    const cart = await ensureCart()
    return await addToCart(cart.id, merchandiseId, quantity)
  } catch {
    return null
  }
}

export async function updateItemAction(
  lineId: string,
  quantity: number,
): Promise<Cart | null> {
  const cart = await resolveCart()
  if (!cart) return null
  try {
    if (quantity <= 0) return await removeFromCart(cart.id, lineId)
    return await updateCartLine(cart.id, lineId, quantity)
  } catch {
    return null
  }
}

export async function removeItemAction(lineId: string): Promise<Cart | null> {
  const cart = await resolveCart()
  if (!cart) return null
  try {
    return await removeFromCart(cart.id, lineId)
  } catch {
    return null
  }
}
