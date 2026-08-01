'use client'

import {
  createContext,
  useContext,
  useEffect,
  useState,
  useTransition,
  type ReactNode,
} from 'react'
import {
  addItemAction,
  getCartAction,
  removeItemAction,
  updateItemAction,
} from '@/app/actions/cart'
import { buildLocalCart, isLocalVariantId } from '@/lib/product-content'
import type { Cart } from '@/lib/shopify'

type CartContextValue = {
  cart: Cart | null
  isOpen: boolean
  isPending: boolean
  openCart: () => void
  closeCart: () => void
  addItem: (merchandiseId: string) => Promise<void>
  updateItem: (lineId: string, quantity: number) => Promise<void>
  removeItem: (lineId: string) => Promise<void>
}

const CartContext = createContext<CartContextValue | null>(null)
const LOCAL_CART_STORAGE_KEY = 'revwall-local-cart'
const LOCAL_LINE_PREFIX = 'local-line:'

type StoredLocalCartItem = {
  merchandiseId: string
  quantity: number
}

function readLocalItems(): StoredLocalCartItem[] {
  if (typeof window === 'undefined') return []

  try {
    const raw = window.localStorage.getItem(LOCAL_CART_STORAGE_KEY)
    if (!raw) return []
    const parsed = JSON.parse(raw)
    if (!Array.isArray(parsed)) return []

    return parsed.filter(
      (item): item is StoredLocalCartItem =>
        typeof item?.merchandiseId === 'string' &&
        isLocalVariantId(item.merchandiseId) &&
        Number.isInteger(item.quantity) &&
        item.quantity > 0,
    )
  } catch {
    return []
  }
}

function writeLocalItems(items: StoredLocalCartItem[]) {
  window.localStorage.setItem(
    LOCAL_CART_STORAGE_KEY,
    JSON.stringify(items.filter((item) => item.quantity > 0)),
  )
}

function updateLocalItems(
  merchandiseId: string,
  quantity: number,
  mode: 'add' | 'set',
): Cart {
  const items = readLocalItems()
  const existing = items.find((item) => item.merchandiseId === merchandiseId)

  if (existing) {
    existing.quantity = mode === 'add' ? existing.quantity + quantity : quantity
  } else if (quantity > 0) {
    items.push({ merchandiseId, quantity })
  }

  const nextItems = items.filter((item) => item.quantity > 0)
  writeLocalItems(nextItems)
  return buildLocalCart(nextItems)
}

export function CartProvider({ children }: { children: ReactNode }) {
  const [cart, setCart] = useState<Cart | null>(null)
  const [isOpen, setIsOpen] = useState(false)
  const [isPending, startTransition] = useTransition()

  useEffect(() => {
    const localCart = buildLocalCart(readLocalItems())
    if (localCart.totalQuantity > 0) setCart(localCart)

    getCartAction()
      .then((remoteCart) => {
        if (remoteCart) {
          setCart(remoteCart)
        } else if (localCart.totalQuantity === 0) {
          setCart(localCart)
        }
      })
      .catch(() => {
        if (localCart.totalQuantity === 0) setCart(localCart)
      })
  }, [])

  const openCart = () => setIsOpen(true)
  const closeCart = () => setIsOpen(false)

  const addItem = async (merchandiseId: string) => {
    setIsOpen(true)
    if (isLocalVariantId(merchandiseId)) {
      setCart(updateLocalItems(merchandiseId, 1, 'add'))
      return
    }

    const next = await addItemAction(merchandiseId, 1)
    if (next) setCart(next)
  }

  const updateItem = async (lineId: string, quantity: number) => {
    if (lineId.startsWith(LOCAL_LINE_PREFIX)) {
      const merchandiseId = lineId.slice(LOCAL_LINE_PREFIX.length)
      setCart(updateLocalItems(merchandiseId, quantity, 'set'))
      return
    }

    const next = await updateItemAction(lineId, quantity)
    if (next) setCart(next)
  }

  const removeItem = async (lineId: string) => {
    if (lineId.startsWith(LOCAL_LINE_PREFIX)) {
      const merchandiseId = lineId.slice(LOCAL_LINE_PREFIX.length)
      setCart(updateLocalItems(merchandiseId, 0, 'set'))
      return
    }

    const next = await removeItemAction(lineId)
    if (next) setCart(next)
  }

  return (
    <CartContext.Provider
      value={{
        cart,
        isOpen,
        isPending,
        openCart,
        closeCart,
        addItem: (id) =>
          new Promise<void>((resolve) =>
            startTransition(async () => {
              await addItem(id)
              resolve()
            }),
          ),
        updateItem: (lineId, quantity) =>
          new Promise<void>((resolve) =>
            startTransition(async () => {
              await updateItem(lineId, quantity)
              resolve()
            }),
          ),
        removeItem: (lineId) =>
          new Promise<void>((resolve) =>
            startTransition(async () => {
              await removeItem(lineId)
              resolve()
            }),
          ),
      }}
    >
      {children}
    </CartContext.Provider>
  )
}

export function useCart() {
  const ctx = useContext(CartContext)
  if (!ctx) throw new Error('useCart must be used within CartProvider')
  return ctx
}
