import { Link } from 'react-router-dom'

/**
 * TAREA #3 - Responsable: @NeyAlejandro (Persona 1)
 * Segun el diagrama de la pizarra (recuadro superior central):
 * - Dos cajas lado a lado: [Num 1] y [Num 2]
 * - Abajo: [Resultado] y [Button] para calcular/limpiar
 */
export default function SumPage() {
  // TODO (@NeyAlejandro): Implementar estados num1, num2, resultado y validación numérica
  return (
    <div className="page-container">
      <div className="card">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
          <h1>Suma de Dos Números</h1>
          <Link to="/menu" className="btn btn-secondary">Volver al Menú</Link>
        </div>
        <p>TODO (@NeyAlejandro): Construir inputs [Num 1], [Num 2], caja [Resultado] y [Button] según el esquema de la pizarra.</p>
      </div>
    </div>
  )
}
