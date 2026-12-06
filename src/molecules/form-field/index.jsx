import { Input } from '../../atoms/input'

export function FormField ({ id, label, error, className = '', ...inputProps }) {
  return (
    <div className={`mb-3 ${className}`.trim()}>
      <label className='form-label small fw-semibold' htmlFor={id}>
        {label}
      </label>
      <Input
        id={id}
        className={error ? 'is-invalid' : ''}
        {...inputProps}
      />
      {error && <div className='invalid-feedback'>{error}</div>}
    </div>
  )
}
