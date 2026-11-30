import { Link } from 'react-router-dom'

/**
 * TAREA #4 - Responsable: @JuanZzz4 (Persona 2)
 * Segun el diagrama de la pizarra (derecha) y requerimiento:
 * - Debe ocupar TODA LA PANTALLA (100vw x 100vh).
 * - Display grande superior para mostrar la operación y resultado.
 * - Botones del diagrama:
 *   Fila 1: [Reset] [÷] [×] [⌫ / -]
 *   Fila 2: [7] [8] [9] [-]
 *   Fila 3: [4] [5] [6] [+]
 *   Fila 4: [1] [2] [3] [=]
 *   Fila 5: [00] [0] [.]
 */
export default function CalculatorPage() {
  // TODO (@JuanZzz4): Implementar calculadora full-screen (100vw, 100vh) con CSS Grid y operaciones básicas (+, -, ×, ÷, Reset, 00)
  return (
    <div style={{ width: '100vw', height: '100vh', display: 'flex', flexDirection: 'column', padding: '1rem' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
        <h1>Calculadora Full Screen</h1>
        <Link
          to="/menu"
          className="btn btn-secondary"
          aria-label="Regresar al menú principal"
        >
          Volver al Menú
        </Link>
      </div>
      <div className="card" style={{ flex: 1 }}>
        <p>TODO (@JuanZzz4): Implementar pantalla de resultados y grilla de botones a pantalla completa.</p>
      </div>
    </div>
  )
}
