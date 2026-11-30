import { Badge, Button, Heading, Text } from '../atoms/index.js'

/**
 * Organismo Navbar: barra/encabezado compartido entre vistas para evitar repetir
 * títulos, badges y el botón "Volver al Menú" en cada página.
 */
export default function Navbar({
  badge,
  title,
  subtitle,
  backTo = '/menu',
  backLabel = '← Menú',
  showBack = true,
  rightAction = null,
  headingSize = 'md',
  className = '',
}) {
  return (
    <header className={`page-header ${className}`.trim()}>
      <div className="page-header-info">
        {badge && <Badge>{badge}</Badge>}
        {title && (
          <Heading as="h1" size={headingSize} className="page-header-title">
            {title}
          </Heading>
        )}
        {subtitle && (
          <Text size="sm" muted className="page-header-subtitle">
            {subtitle}
          </Text>
        )}
      </div>

      <div className="page-header-actions">
        {rightAction}
        {showBack && backTo && (
          <Button to={backTo} variant="secondary">
            {backLabel}
          </Button>
        )}
      </div>
    </header>
  )
}
