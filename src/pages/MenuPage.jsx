import { Link } from 'react-router-dom'

/**
 * TAREA #2 - Responsable: @NeyAlejandro (Persona 1)
 * Pantalla central después del Login (según el segundo bloque del diagrama en la pizarra):
 * - Botón 1: SUM -> redirige a /sum
 * - Botón 2: Calculator -> redirige a /calculator
 * - Botón 3: Api -> redirige a /api
 * - Botón 4: Form -> redirige a /form
 */
export default function MenuPage({ user, onLogout }) {
  return (
    <div className="page-container">
      <div className="card" style={{ maxWidth: '480px', margin: '3rem auto', textAlign: 'center' }}>
        <h1 style={{ marginBottom: '0.5rem' }}>Menú Principal</h1>
        <p style={{ color: '#94a3b8', marginBottom: '2rem' }}>
          Bienvenido, <strong>{user || 'Usuario'}</strong>
        </p>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          <Link to="/sum" className="btn">SUM (Suma de 2 Números)</Link>
          <Link to="/calculator" className="btn">Calculator (Pantalla Completa)</Link>
          <Link to="/api" className="btn">API (Consumo con Debounce & Modal)</Link>
          <Link to="/form" className="btn">Form (React Hook Form + Zod)</Link>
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
