import { AuthLayout } from '../components/templates/index.js'
import { NavigationMenu } from '../components/organisms/index.js'
import { MENU_OPTIONS } from '../config/menuOptions.js'

/**
 * Página de Menú Principal refactorizada con Atomic Design:
 * Genera las opciones dinámicamente desde MENU_OPTIONS usando NavigationMenu + NavButton.
 */
export default function MenuPage({ user, onLogout }) {
  return (
    <AuthLayout
      badge="Sesión Activa"
      title="Menú de Componentes"
      subtitle={
        <>
          Usuario autenticado: <strong className="text-accent">{user}</strong>
        </>
      }
      maxWidth="460px"
    >
      <NavigationMenu
        options={MENU_OPTIONS}
        footerActionLabel="Cerrar Sesión"
        onFooterAction={onLogout}
      />
    </AuthLayout>
  )
}
