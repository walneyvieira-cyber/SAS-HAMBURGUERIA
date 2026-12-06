export function Badge ({ children, variant = 'secondary', className = '' }) {
  const classes = ['badge', `text-bg-${variant}`, className]
    .filter(Boolean)
    .join(' ')
  return <span className={classes}>{children}</span>
}
