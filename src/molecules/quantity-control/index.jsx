import { Button } from '../../atoms/button'

export function QuantityControl ({
  quantity,
  onDecrease,
  onIncrease,
  size = 'sm'
}) {
  return (
    <div className='d-inline-flex align-items-center gap-1 bg-light rounded-pill p-1 border'>
      <Button
        variant='light'
        size={size}
        className='rounded-circle qty-btn'
        onClick={onDecrease}
        aria-label='Diminuir quantidade'
      >
        −
      </Button>
      <span className='px-2 fw-semibold small text-dark qty-value'>
        {quantity}
      </span>
      <Button
        variant='light'
        size={size}
        className='rounded-circle qty-btn'
        onClick={onIncrease}
        aria-label='Aumentar quantidade'
      >
        +
      </Button>
    </div>
  )
}
