export function Input ({ type = 'text', className = '', ...props }) {
  const classes = ['form-control', className].filter(Boolean).join(' ')
  return <input type={type} className={classes} {...props} />
}
