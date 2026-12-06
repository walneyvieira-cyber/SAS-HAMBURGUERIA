import { useState, useEffect, useMemo, useCallback } from 'react'
import { StoreContext } from './useStore'
import {
  DEFAULT_STORE_CONFIG,
  DEFAULT_CATEGORIES,
  DEFAULT_PRODUCTS
} from '../data/seedData'
import { generateId } from '../utils/format'

const STORAGE_KEYS = {
  store: 'cardapio_store_config_v1',
  categories: 'cardapio_categories_v1',
  products: 'cardapio_products_v1',
  cart: 'cardapio_cart_v1'
}

function readStorage (key, fallback) {
  try {
    const raw = window.localStorage.getItem(key)
    if (!raw) return fallback
    const parsed = JSON.parse(raw)
    return parsed ?? fallback
  } catch {
    return fallback
  }
}

function writeStorage (key, value) {
  try {
    window.localStorage.setItem(key, JSON.stringify(value))
  } catch {
    // Ignora falha de cota ou modo privado
  }
}

export function StoreProvider ({ children }) {
  const [storeConfig, setStoreConfig] = useState(() =>
    readStorage(STORAGE_KEYS.store, DEFAULT_STORE_CONFIG)
  )
  const [categories, setCategories] = useState(() =>
    readStorage(STORAGE_KEYS.categories, DEFAULT_CATEGORIES)
  )
  const [products, setProducts] = useState(() =>
    readStorage(STORAGE_KEYS.products, DEFAULT_PRODUCTS)
  )
  const [cart, setCart] = useState(() =>
    readStorage(STORAGE_KEYS.cart, [])
  )

  useEffect(() => {
    writeStorage(STORAGE_KEYS.store, storeConfig)
    document.documentElement.style.setProperty(
      '--brand-accent',
      storeConfig.accentColor || DEFAULT_STORE_CONFIG.accentColor
    )
  }, [storeConfig])

  useEffect(() => {
    writeStorage(STORAGE_KEYS.categories, categories)
  }, [categories])

  useEffect(() => {
    writeStorage(STORAGE_KEYS.products, products)
  }, [products])

  useEffect(() => {
    writeStorage(STORAGE_KEYS.cart, cart)
  }, [cart])

  const updateStoreConfig = useCallback((nextConfig) => {
    setStoreConfig((prev) => ({ ...prev, ...nextConfig }))
  }, [])

  const resetAllData = useCallback(() => {
    setStoreConfig(DEFAULT_STORE_CONFIG)
    setCategories(DEFAULT_CATEGORIES)
    setProducts(DEFAULT_PRODUCTS)
    setCart([])
  }, [])

  // CRUD de Categorias
  const addCategory = useCallback((data) => {
    const newCategory = {
      id: generateId('cat'),
      name: data.name.trim(),
      description: (data.description || '').trim()
    }
    setCategories((prev) => [...prev, newCategory])
    return newCategory
  }, [])

  const updateCategory = useCallback((id, data) => {
    setCategories((prev) =>
      prev.map((cat) =>
        cat.id === id
          ? {
              ...cat,
              name: data.name.trim(),
              description: (data.description || '').trim()
            }
          : cat
      )
    )
  }, [])

  const deleteCategory = useCallback(
    (id) => {
      const hasProducts = products.some((p) => p.categoryId === id)
      if (hasProducts) {
        return {
          ok: false,
          message:
            'Esta categoria possui produtos vinculados. Remova ou mova os produtos antes de excluí-la.'
        }
      }
      setCategories((prev) => prev.filter((cat) => cat.id !== id))
      return { ok: true }
    },
    [products]
  )

  // CRUD de Produtos
  const addProduct = useCallback((data) => {
    const newProduct = {
      id: generateId('prod'),
      categoryId: data.categoryId,
      name: data.name.trim(),
      description: (data.description || '').trim(),
      price: Number(data.price) || 0,
      image: (data.image || '').trim(),
      available: data.available !== false
    }
    setProducts((prev) => [...prev, newProduct])
    return newProduct
  }, [])

  const updateProduct = useCallback((id, data) => {
    setProducts((prev) =>
      prev.map((prod) =>
        prod.id === id
          ? {
              ...prod,
              categoryId: data.categoryId,
              name: data.name.trim(),
              description: (data.description || '').trim(),
              price: Number(data.price) || 0,
              image: (data.image || '').trim(),
              available: data.available !== false
            }
          : prod
      )
    )
  }, [])

  const deleteProduct = useCallback((id) => {
    setProducts((prev) => prev.filter((prod) => prod.id !== id))
    setCart((prev) => prev.filter((item) => item.productId !== id))
  }, [])

  // Carrinho de Compras
  const addToCart = useCallback((productId) => {
    setCart((prev) => {
      const existing = prev.find((item) => item.productId === productId)
      if (existing) {
        return prev.map((item) =>
          item.productId === productId
            ? { ...item, quantity: item.quantity + 1 }
            : item
        )
      }
      return [...prev, { productId, quantity: 1 }]
    })
  }, [])

  const updateCartQuantity = useCallback((productId, quantity) => {
    if (quantity <= 0) {
      setCart((prev) => prev.filter((item) => item.productId !== productId))
      return
    }
    setCart((prev) =>
      prev.map((item) =>
        item.productId === productId ? { ...item, quantity } : item
      )
    )
  }, [])

  const removeFromCart = useCallback((productId) => {
    setCart((prev) => prev.filter((item) => item.productId !== productId))
  }, [])

  const clearCart = useCallback(() => {
    setCart([])
  }, [])

  const cartItems = useMemo(() => {
    return cart
      .map((entry) => {
        const product = products.find((p) => p.id === entry.productId)
        if (!product || !product.available) return null
        return {
          ...product,
          quantity: entry.quantity,
          subtotal: product.price * entry.quantity
        }
      })
      .filter(Boolean)
  }, [cart, products])

  const cartCount = useMemo(
    () => cartItems.reduce((sum, item) => sum + item.quantity, 0),
    [cartItems]
  )

  const cartTotal = useMemo(
    () => cartItems.reduce((sum, item) => sum + item.subtotal, 0),
    [cartItems]
  )

  const value = useMemo(
    () => ({
      storeConfig,
      categories,
      products,
      cartItems,
      cartCount,
      cartTotal,
      updateStoreConfig,
      resetAllData,
      addCategory,
      updateCategory,
      deleteCategory,
      addProduct,
      updateProduct,
      deleteProduct,
      addToCart,
      updateCartQuantity,
      removeFromCart,
      clearCart
    }),
    [
      storeConfig,
      categories,
      products,
      cartItems,
      cartCount,
      cartTotal,
      updateStoreConfig,
      resetAllData,
      addCategory,
      updateCategory,
      deleteCategory,
      addProduct,
      updateProduct,
      deleteProduct,
      addToCart,
      updateCartQuantity,
      removeFromCart,
      clearCart
    ]
  )

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>
}
