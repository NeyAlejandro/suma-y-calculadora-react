import { Navigate } from 'react-router-dom'

/**
 * Organismo ProtectedRoute: encapsula la condición de componente para proteger rutas.
 */
export default function ProtectedRoute({ isAllowed, redirectTo = '/login', children }) {
  if (!isAllowed) {
    return <Navigate to={redirectTo} replace />
  }
  return children
}
