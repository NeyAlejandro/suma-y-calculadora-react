import { Button } from '../atoms/index.js'
import { NavButton } from '../molecules/index.js'

/**
 * Organismo NavigationMenu: renderiza las opciones de navegación con .map()
 * y el botón opcional de acción secundaria (ej. Cerrar Sesión).
 */
export default function NavigationMenu({
  options = [],
  footerActionLabel,
  onFooterAction,
}) {
  return (
    <nav className="nav-menu" aria-label="Menú principal">
      <div className="nav-menu-list">
        {options.map((option) => (
          <NavButton
            key={option.to}
            to={option.to}
            title={option.title}
            description={option.description}
          />
        ))}
      </div>

      {footerActionLabel && onFooterAction && (
        <Button
          variant="secondary"
          fullWidth
          onClick={onFooterAction}
          className="nav-menu-footer-btn"
        >
          {footerActionLabel}
        </Button>
      )}
    </nav>
  )
}
