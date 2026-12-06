import { Link } from 'react-router'
import { Badge } from '../../atoms/badge'
import { Button } from '../../atoms/button'
import { Price } from '../../atoms/price'

export function StoreHeader ({
  storeConfig,
  cartCount,
  cartTotal,
  onOpenCart
}) {
  return (
    <header className='store-header bg-white border-bottom sticky-top shadow-sm'>
      <div className='container py-3'>
        <div className='d-flex flex-wrap align-items-center justify-content-between gap-3'>
          <div className='d-flex align-items-center gap-3 min-w-0'>
            <div className='store-logo-badge d-flex align-items-center justify-content-center rounded-3 text-white fw-bold fs-4 flex-shrink-0'>
              {storeConfig.name.slice(0, 1).toUpperCase()}
            </div>
            <div className='min-w-0'>
              <div className='d-flex align-items-center gap-2 flex-wrap'>
                <h1 className='h5 fw-bold mb-0 text-dark text-truncate'>
                  {storeConfig.name}
                </h1>
                <Badge variant={storeConfig.isOpen ? 'success' : 'danger'}>
                  {storeConfig.isOpen ? 'Aberto' : 'Fechado'}
                </Badge>
              </div>
              <p className='text-muted small mb-0 text-truncate'>
                {storeConfig.openingHours}
                {storeConfig.address ? ` • ${storeConfig.address}` : ''}
              </p>
            </div>
          </div>

          <div className='d-flex align-items-center gap-2'>
            <Link
              to='/admin'
              className='btn btn-outline-secondary btn-sm rounded-pill px-3'
            >
              Área Admin
            </Link>
            <Button
              variant='brand'
              size='sm'
              className='rounded-pill px-3 d-none d-md-inline-flex align-items-center gap-2 fw-semibold'
              onClick={onOpenCart}
            >
              <span>🛒 Carrinho</span>
              {cartCount > 0 && (
                <span className='badge bg-white text-dark rounded-pill'>
                  {cartCount} • <Price value={cartTotal} />
                </span>
              )}
            </Button>
          </div>
        </div>
      </div>
    </header>
  )
}
