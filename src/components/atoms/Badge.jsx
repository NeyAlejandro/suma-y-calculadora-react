export default function Badge({ children, variant = 'info', className = '', ...rest }) {
  const variantClass = variant !== 'info' ? `badge-${variant}` : ''
  return (
    <span className={`badge ${variantClass} ${className}`.trim()} {...rest}>
      {children}
    </span>
  )
}
