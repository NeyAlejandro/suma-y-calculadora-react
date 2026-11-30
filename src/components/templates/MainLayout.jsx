import { Navbar } from '../organisms/index.js'

/**
 * Template MainLayout: contenedor de página reutilizable con tarjeta y Navbar con botón "← Menú".
 * Usado por SumPage, FormPage y ApiPage para eliminar toda repetición de encabezados y contenedores.
 */
export default function MainLayout({
  badge,
  title,
  subtitle,
  backTo = '/menu',
  backLabel = '← Menú',
  centered = false,
  maxWidth = '960px',
  rightAction = null,
  children,
}) {
  return (
    <main className={`page-container ${centered ? 'layout-centered' : ''}`.trim()}>
      <section className="card main-card" style={{ maxWidth }}>
        <Navbar
          badge={badge}
          title={title}
          subtitle={subtitle}
          backTo={backTo}
          backLabel={backLabel}
          rightAction={rightAction}
        />
        {children}
      </section>
    </main>
  )
}
