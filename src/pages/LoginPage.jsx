import { useState } from 'react'

/**
 * TAREA #1 - Responsable: @NeyAlejandro (Persona 1)
 * Segun el diagrama de la pizarra:
 * - Input: Username
 * - Input: Pass (Password)
 * - Button: Login -> Al iniciar sesión, activa la condición de componente para pasar al Menú Principal (/menu)
 */
export default function LoginPage({ onLogin }) {
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')

  const handleSubmit = (e) => {
    e.preventDefault()
    // TODO (@NeyAlejandro): Validar credenciales (que no estén vacíos, mostrar error si falta algo)
    if (username.trim()) {
      onLogin(username)
    }
  }

  return (
    <div className="page-container">
      <div className="card" style={{ maxWidth: '420px', margin: '4rem auto' }}>
        <h1 style={{ marginBottom: '1.5rem', textAlign: 'center' }}>Iniciar Sesión</h1>
        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          <input
            type="text"
            placeholder="Username"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            style={{ padding: '0.75rem', borderRadius: '8px', border: '1px solid #475569' }}
          />
          <input
            type="password"
            placeholder="Pass"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            style={{ padding: '0.75rem', borderRadius: '8px', border: '1px solid #475569' }}
          />
          <button type="submit" className="btn">
            Login
          </button>
        </form>
      </div>
    </div>
  )
}
