import { useState } from 'react'
import { Button } from '../../atoms/button'
import { Price } from '../../atoms/price'
import { QuantityControl } from '../quantity-control'

export function ProductCard ({
  product,
  categoryName,
  quantityInCart,
  onAdd,
  onUpdateQuantity
}) {
  const [imgError, setImgError] = useState(false)
  const hasImage = Boolean(product.image) && !imgError

  return (
    <div className='card h-100 border-0 shadow-sm product-card'>
      <div className='product-card-img-wrapper bg-light'>
        {hasImage
          ? (
            <img
              src={product.image}
              alt={product.name}
              className='product-card-img'
              loading='lazy'
              onError={() => setImgError(true)}
            />
            )
          : (
            <div className='product-card-placeholder d-flex align-items-center justify-content-center text-muted'>
              <span className='fs-1'>🍽️</span>
            </div>
            )}
      </div>
      <div className='card-body d-flex flex-column'>
        {categoryName && (
          <span className='text-uppercase text-muted fw-semibold small mb-1 product-cat-label'>
            {categoryName}
          </span>
        )}
        <h3 className='h6 fw-bold mb-1 text-dark'>{product.name}</h3>
        {product.description && (
          <p className='text-muted small mb-3 flex-grow-1 line-clamp-2'>
            {product.description}
          </p>
        )}
        <div className='d-flex align-items-center justify-content-between gap-2 mt-auto pt-2 border-top'>
          <Price value={product.price} className='fw-bold fs-6 text-brand' />
          {quantityInCart > 0
            ? (
              <QuantityControl
                quantity={quantityInCart}
                onDecrease={() => onUpdateQuantity(product.id, quantityInCart - 1)}
                onIncrease={() => onUpdateQuantity(product.id, quantityInCart + 1)}
              />
              )
            : (
              <Button
                variant='brand'
                size='sm'
                className='rounded-pill px-3 fw-semibold'
                onClick={() => onAdd(product.id)}
              >
                + Adicionar
              </Button>
              )}
        </div>
      </div>
    </div>
  )
}
