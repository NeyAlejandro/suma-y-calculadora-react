import { Link } from 'react-router-dom'

/**
 * TAREA #1 (Parte 2) - Responsable: @NeyAlejandro (Persona 1)
 * Pantalla central después del Login (según el segundo bloque del diagrama en la pizarra):
 * - [ SUM ] -> redirige a /sum
 * - [ Calculator ] -> redirige a /calculator
 * - [ Api ] -> redirige a /api
 * - [ Form ] -> redirige a /form
 */
export default function MenuPage({ user, onLogout }) {
  return (
    <div className="page-container" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', minHeight: '100vh' }}>
      <div className="card" style={{ width: '100%', maxWidth: '460px', textAlign: 'center', padding: '2.5rem 2rem' }}>
        <span className="badge">Sesión Activa</span>
        <h1 style={{ fontSize: '1.85rem', marginTop: '0.5rem', marginBottom: '0.25rem' }}>
          Menú de Componentes
        </h1>
        <p style={{ color: '#94a3b8', marginBottom: '2rem', fontSize: '0.95rem' }}>
          Usuario autenticado: <strong style={{ color: '#38bdf8' }}>{user}</strong>
        </p>

        {/* Bloque exacto de la pizarra: SUM, Calculator, Api, Form */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          <Link to="/sum" className="menu-option-btn">
            <span className="menu-option-title">SUM</span>
            <span className="menu-option-desc">Suma de dos números (Num 1 + Num 2)</span>
          </Link>

          <Link to="/calculator" className="menu-option-btn">
            <span className="menu-option-title">Calculator</span>
            <span className="menu-option-desc">Calculadora básica a pantalla completa</span>
          </Link>

          <Link to="/api" className="menu-option-btn">
            <span className="menu-option-title">Api</span>
            <span className="menu-option-desc">Consumo de API con Debounce y Modal</span>
          </Link>

          <Link to="/form" className="menu-option-btn">
            <span className="menu-option-title">Form</span>
            <span className="menu-option-desc">Formulario con React Hook Form + Zod</span>
          </Link>
        </div>

        <button
          onClick={onLogout}
          className="btn btn-secondary"
          style={{ marginTop: '2rem', width: '100%' }}
        >
          Cerrar Sesión
        </button>
      </div>
    </div>
  )
}
