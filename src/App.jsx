import { Routes, Route, Navigate } from 'react-router-dom'
import { useAuth } from './hooks/index.js'
import { ProtectedRoute } from './components/organisms/index.js'
import LoginPage from './pages/LoginPage.jsx'
import MenuPage from './pages/MenuPage.jsx'
import SumPage from './pages/SumPage.jsx'
import CalculatorPage from './pages/CalculatorPage.jsx'
import ApiPage from './pages/ApiPage.jsx'
import FormPage from './pages/FormPage.jsx'

/**
 * Componente principal de rutas y condición de autenticación.
 * Centraliza la protección de rutas iterando una configuración declarativa con .map().
 */
export default function App() {
  const { user, isAuthenticated, login, logout } = useAuth()

  const protectedRoutes = [
    { path: '/menu', element: <MenuPage user={user} onLogout={logout} /> },
    { path: '/sum', element: <SumPage user={user} /> },
    { path: '/calculator', element: <CalculatorPage /> },
    { path: '/api', element: <ApiPage /> },
    { path: '/form', element: <FormPage /> },
  ]

  return (
    <Routes>
      <Route
        path="/login"
        element={
          <ProtectedRoute isAllowed={!isAuthenticated} redirectTo="/menu">
            <LoginPage onLogin={login} />
          </ProtectedRoute>
        }
      />

      {protectedRoutes.map(({ path, element }) => (
        <Route
          key={path}
          path={path}
          element={
            <ProtectedRoute isAllowed={isAuthenticated} redirectTo="/login">
              {element}
            </ProtectedRoute>
          }
        />
      ))}

      <Route
        path="*"
        element={<Navigate to={isAuthenticated ? '/menu' : '/login'} replace />}
      />
    </Routes>
  )
}
