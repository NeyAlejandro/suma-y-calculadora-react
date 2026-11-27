import { useState } from 'react'
import { Link } from 'react-router-dom'

/**
 * TAREA #2 - Responsable: @NeyAlejandro (Persona 1)
 * Según el diagrama de la pizarra (recuadro superior central):
 * - Fila 1: Dos cajas lado a lado: [Num 1] y [Num 2]
 * - Fila 2: Abajo a la izquierda [Resultado] y a la derecha [Button] para calcular
 */
export default function SumPage() {
  const [num1, setNum1] = useState('')
  const [num2, setNum2] = useState('')
  const [resultado, setResultado] = useState(null)
  const [error, setError] = useState('')

  const handleSumar = (e) => {
    e.preventDefault()

    if (num1.trim() === '' || num2.trim() === '') {
      setError('Por favor ingresa ambos números (Num 1 y Num 2).')
      setResultado(null)
      return
    }

    const parsed1 = Number(num1)
    const parsed2 = Number(num2)

    if (Number.isNaN(parsed1) || Number.isNaN(parsed2)) {
      setError('Los valores ingresados deben ser números válidos.')
      setResultado(null)
      return
    }

    setError('')
    // Redondear posibles imprecisiones de punto flotante en JS (ej. 0.1 + 0.2)
    const suma = Number((parsed1 + parsed2).toFixed(6))
    setResultado(suma)
  }

  const handleLimpiar = () => {
    setNum1('')
    setNum2('')
    setResultado(null)
    setError('')
  }

  return (
    <div className="page-container" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', minHeight: '100vh' }}>
      <div className="card" style={{ width: '100%', maxWidth: '560px', padding: '2.5rem 2rem' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.75rem', gap: '1rem', flexWrap: 'wrap' }}>
          <div>
            <span className="badge">Módulo SUM</span>
            <h1 style={{ fontSize: '1.6rem', marginTop: '0.35rem' }}>Suma de Dos Números</h1>
          </div>
          <Link to="/menu" className="btn btn-secondary">
            ← Menú
          </Link>
        </div>

        <form onSubmit={handleSumar} style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
          {/* Fila superior de la pizarra: [Num 1]  [Num 2] */}
          <div className="sum-top-row">
            <div className="form-group">
              <label htmlFor="num1" className="input-label">Num 1</label>
              <input
                id="num1"
                type="number"
                step="any"
                className="input-box sum-input"
                placeholder="Num 1"
                value={num1}
                onChange={(e) => {
                  setNum1(e.target.value)
                  if (error) setError('')
                }}
              />
            </div>

            <div className="sum-plus-symbol">+</div>

            <div className="form-group">
              <label htmlFor="num2" className="input-label">Num 2</label>
              <input
                id="num2"
                type="number"
                step="any"
                className="input-box sum-input"
                placeholder="Num 2"
                value={num2}
                onChange={(e) => {
                  setNum2(e.target.value)
                  if (error) setError('')
                }}
              />
            </div>
          </div>

          {error && (
            <div className="error-banner" role="alert">
              {error}
            </div>
          )}

          {/* Fila inferior de la pizarra: [Resultado]  [Button] */}
          <div className="sum-bottom-row">
            <div className="result-box" aria-live="polite">
              <span className="result-label">Resultado</span>
              <span className="result-value">
                {resultado !== null ? resultado : '—'}
              </span>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
              <button type="submit" className="btn" style={{ height: '100%', minHeight: '52px', padding: '0 1.5rem' }}>
                Button (Sumar)
              </button>
              {(num1 !== '' || num2 !== '' || resultado !== null) && (
                <button
                  type="button"
                  onClick={handleLimpiar}
                  className="btn btn-secondary"
                  style={{ padding: '0.45rem 1rem', fontSize: '0.85rem' }}
                >
                  Limpiar
                </button>
              )}
            </div>
          </div>
        </form>
      </div>
    </div>
  )
}
