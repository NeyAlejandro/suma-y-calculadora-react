import { Badge, Heading, Text } from '../atoms/index.js'

/**
 * Template AuthLayout: estructura centrada vertical y horizontalmente con tarjeta,
 * badge, título y subtítulo (compartida por LoginPage y MenuPage).
 */
export default function AuthLayout({
  badge,
  title,
  subtitle,
  maxWidth = '400px',
  children,
}) {
  return (
    <main className="page-container layout-centered">
      <section className="card auth-card" style={{ maxWidth }}>
        <header className="auth-card-header">
          {badge && <Badge>{badge}</Badge>}
          {title && (
            <Heading as="h1" size="xl" className="auth-card-title">
              {title}
            </Heading>
          )}
          {subtitle && (
            <Text muted size="sm" className="auth-card-subtitle">
              {subtitle}
            </Text>
          )}
        </header>
        {children}
      </section>
    </main>
  )
}
