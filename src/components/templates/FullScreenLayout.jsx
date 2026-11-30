import { Navbar } from '../organisms/index.js'

/**
 * Template FullScreenLayout: ocupa 100vw x 100vh con cabecera compacta y área principal expandible.
 * Usado por CalculatorPage.
 */
export default function FullScreenLayout({
  badge,
  title,
  backTo = '/menu',
  backLabel = 'Volver al Menú',
  children,
}) {
  return (
    <main className="fullscreen-layout">
      <Navbar
        badge={badge}
        title={title}
        backTo={backTo}
        backLabel={backLabel}
        headingSize="md"
        className="fullscreen-header"
      />
      <div className="fullscreen-body">{children}</div>
    </main>
  )
}
