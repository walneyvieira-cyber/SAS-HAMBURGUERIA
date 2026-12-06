import { useState } from 'react'
import { Outlet } from 'react-router'
import { useStore } from '../../context/useStore'
import { StoreHeader } from '../../organisms/store-header'
import { CartDrawer } from '../../organisms/cart-drawer'
import { Price } from '../../atoms/price'

export function StoreTemplate () {
  const [isCartOpen, setIsCartOpen] = useState(false)
  const {
    storeConfig,
    cartItems,
    cartCount,
    cartTotal,
    updateCartQuantity,
    removeFromCart,
    clearCart
  } = useStore()

  return (
    <div className='min-vh-100 d-flex flex-column bg-light store-layout'>
      <StoreHeader
        storeConfig={storeConfig}
        cartCount={cartCount}
        cartTotal={cartTotal}
        onOpenCart={() => setIsCartOpen(true)}
      />

      <main className='flex-grow-1 pb-5'>
        <Outlet />
      </main>

      <footer className='bg-white border-top py-3 text-center text-muted small mt-auto'>
        <div className='container'>
          {storeConfig.name} • Pedidos enviados diretamente via WhatsApp
        </div>
      </footer>

      {cartCount > 0 && (
        <div className='mobile-cart-bar d-md-none fixed-bottom p-3'>
          <button
            type='button'
            className='btn btn-brand w-100 rounded-pill py-2 px-3 shadow-lg d-flex align-items-center justify-content-between fw-bold'
            onClick={() => setIsCartOpen(true)}
          >
            <span>
              🛒 Ver carrinho ({cartCount}{' '}
              {cartCount === 1 ? 'item' : 'itens'})
            </span>
            <Price value={cartTotal} />
          </button>
        </div>
      )}

      <CartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        storeConfig={storeConfig}
        cartItems={cartItems}
        cartTotal={cartTotal}
        onUpdateQuantity={updateCartQuantity}
        onRemoveItem={removeFromCart}
        onClearCart={clearCart}
      />
    </div>
  )
}
