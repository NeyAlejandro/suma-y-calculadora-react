export default function ErrorText({ message, variant = 'inline', className = '' }) {
  if (!message) return null

  const baseClass = variant === 'banner' ? 'error-banner' : 'error-inline'

  return (
    <div className={`${baseClass} ${className}`.trim()} role="alert">
      {message}
    </div>
  )
}
