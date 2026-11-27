import { useState } from 'react'

/**
 * TAREA #1 - Responsable: @NeyAlejandro (Persona 1)
 * Según el diagrama de la pizarra (primer recuadro izquierdo):
 * - Input: [Username]
 * - Input: [Pass]
 * - Botón: [Button] -> Al iniciar sesión, activa la condición de componente para pasar al Menú Principal (/menu)
 */
export default function LoginPage({ onLogin }) {
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')

  const handleSubmit = (e) => {
    e.preventDefault()

    if (!username.trim() || !password.trim()) {
      setError('Por favor ingresa tu Username y tu Pass para continuar.')
      return
    }

    if (password.trim().length < 3) {
      setError('La contraseña debe tener al menos 3 caracteres.')
      return
    }

    setError('')
    onLogin(username)
  }

  return (
    <div className="page-container" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', minHeight: '100vh' }}>
      <div className="card" style={{ width: '100%', maxWidth: '400px', padding: '2.5rem 2rem' }}>
        <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
          <span className="badge">Acceso al Sistema</span>
          <h1 style={{ fontSize: '1.85rem', marginTop: '0.5rem' }}>Login</h1>
          <p style={{ color: '#94a3b8', fontSize: '0.9rem', marginTop: '0.25rem' }}>
            Ingresa tus credenciales para desbloquear el menú
          </p>
        </div>

        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.15rem' }}>
          <div className="form-group">
            <label htmlFor="username" className="input-label">Username</label>
            <input
              id="username"
              type="text"
              className="input-box"
              placeholder="Username"
              value={username}
              onChange={(e) => {
                setUsername(e.target.value)
                if (error) setError('')
              }}
              autoComplete="username"
            />
          </div>

          <div className="form-group">
            <label htmlFor="password" className="input-label">Pass</label>
            <input
              id="password"
              type="password"
              className="input-box"
              placeholder="Pass"
              value={password}
              onChange={(e) => {
                setPassword(e.target.value)
                if (error) setError('')
              }}
              autoComplete="current-password"
            />
          </div>

          {error && (
            <div className="error-banner" role="alert">
              {error}
            </div>
          )}

          <button type="submit" className="btn btn-login" style={{ marginTop: '0.5rem' }}>
            Button (Iniciar Sesión)
          </button>
        </form>
      </div>
    </div>
  )
}
