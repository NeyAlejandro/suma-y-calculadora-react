export default function Heading({ as: Tag = 'h1', size = 'lg', className = '', children, ...rest }) {
  return (
    <Tag className={`heading heading-${size} ${className}`.trim()} {...rest}>
      {children}
    </Tag>
  )
}
