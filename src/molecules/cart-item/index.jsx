import { Price } from '../../atoms/price'
import { QuantityControl } from '../quantity-control'

export function CartItem ({ item, onUpdateQuantity, onRemove }) {
  return (
    <div className='d-flex gap-3 py-3 border-bottom align-items-start'>
      <div className='cart-item-thumb rounded bg-light flex-shrink-0 overflow-hidden d-flex align-items-center justify-content-center'>
        {item.image
          ? (
            <img
              src={item.image}
              alt={item.name}
              className='w-100 h-100 object-fit-cover'
            />
            )
          : (
            <span>🍽️</span>
            )}
      </div>

      <div className='flex-grow-1 min-w-0'>
        <div className='d-flex justify-content-between align-items-start gap-2'>
          <h4 className='h6 fw-semibold mb-1 text-truncate'>{item.name}</h4>
          <button
            type='button'
            className='btn btn-link btn-sm text-danger p-0 text-decoration-none flex-shrink-0'
            onClick={() => onRemove(item.id)}
            aria-label={`Remover ${item.name}`}
            title='Remover item'
          >
            Remover
          </button>
        </div>

        <div className='text-muted small mb-2'>
          Unitário: <Price value={item.price} />
        </div>

        <div className='d-flex justify-content-between align-items-center'>
          <QuantityControl
            quantity={item.quantity}
            onDecrease={() => onUpdateQuantity(item.id, item.quantity - 1)}
            onIncrease={() => onUpdateQuantity(item.id, item.quantity + 1)}
          />
          <Price value={item.subtotal} className='fw-bold text-dark' />
        </div>
      </div>
    </div>
  )
}
