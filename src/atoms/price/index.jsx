import { formatCurrency } from '../../utils/format'

export function Price ({ value, className = '' }) {
  return <span className={className}>{formatCurrency(value)}</span>
}
