import { Button, Heading } from '../atoms/index.js'

/**
 * Molécula ResultCard: reutilizable tanto para mostrar resultados escalares (SumPage)
 * como resúmenes de datos enviados (FormPage).
 */
export default function ResultCard({
  label,
  title,
  value,
  emptyFallback = '—',
  variant = 'dashed',
  actionLabel,
  onAction,
  children,
  className = '',
}) {
  const variantClass = variant === 'success' ? 'result-card-success' : 'result-box'

  return (
    <div className={`${variantClass} ${className}`.trim()} aria-live="polite">
      {label && <span className="result-label">{label}</span>}
      {title && (
        <Heading as="h3" size="sm" className="result-card-title">
          {title}
        </Heading>
      )}

      {children ? (
        children
      ) : (
        <span className="result-value">
          {value !== null && value !== undefined ? value : emptyFallback}
        </span>
      )}

      {actionLabel && onAction && (
        <Button variant="secondary" onClick={onAction} className="result-card-action">
          {actionLabel}
        </Button>
      )}
    </div>
  )
}
