import { Link } from 'react-router-dom'

/**
 * TAREA #5 - Responsable: @JuanZzz4 (Persona 2)
 * Segun el diagrama de la pizarra (abajo al centro y derecha):
 * - Buscador superior con DEBOUNCE ([Debounce | 🔍]) para filtrar personajes/elementos sin saturar la API (ej. PokéAPI, Star Wars SWAPI o Rick & Morty).
 * - Grilla de tarjetas (4 columnas en el dibujo) con imagen y texto.
 * - Al hacer clic en una tarjeta, abrir un MODAL de detalle con botón [X] para cerrar, imagen a la izquierda y descripción a la derecha.
 */
export default function ApiPage() {
  // TODO (@JuanZzz4): Implementar custom hook o efecto de Debounce, fetch a la API elegida, grilla de cards y modal con botón [X]
  return (
    <div className="page-container">
      <div className="card">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
          <h1>Consumo de API (con Debounce y Modal)</h1>
          <Link to="/menu" className="btn btn-secondary">Volver al Menú</Link>
        </div>
        <p>TODO (@JuanZzz4): Implementar barra de búsqueda con Debounce, tarjetas y modal de detalle [X].</p>
      </div>
    </div>
  )
}
