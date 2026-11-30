export default function Label({ as: Tag = 'label', htmlFor, children, className = '', ...rest }) {
  if (!children) return null

  return (
    <Tag
      htmlFor={Tag === 'label' ? htmlFor : undefined}
      className={`input-label ${className}`.trim()}
      {...rest}
    >
      {children}
    </Tag>
  )
}
