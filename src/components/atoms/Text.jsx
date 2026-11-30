export default function Text({ as: Tag = 'p', muted = false, size = 'md', className = '', children, ...rest }) {
  const mutedClass = muted ? 'text-muted' : ''
  return (
    <Tag className={`text text-${size} ${mutedClass} ${className}`.trim()} {...rest}>
      {children}
    </Tag>
  )
}
