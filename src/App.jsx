import { useState, useEffect } from 'react'
import { Routes, Route, Navigate } from 'react-router-dom'
import LoginPage from './pages/LoginPage.jsx'
import MenuPage from './pages/MenuPage.jsx'
import SumPage from './pages/SumPage.jsx'
import CalculatorPage from './pages/CalculatorPage.jsx'
import ApiPage from './pages/ApiPage.jsx'
import FormPage from './pages/FormPage.jsx'

/**
 * Componente principal de rutas y condición de autenticación.
 * Responsable: Persona 1 (@NeyAlejandro)
 */
export default function App() {
  const [user, setUser] = useState(() => {
    return sessionStorage.getItem('auth_user') || null
  })
  const isAuthenticated = Boolean(user)

  useEffect(() => {
    if (user) {
      sessionStorage.setItem('auth_user', user)
    } else {
      sessionStorage.removeItem('auth_user')
    }
  }, [user])

  const handleLogin = (username) => {
    setUser(username.trim())
  }

  const handleLogout = () => {
    setUser(null)
  }

  return (
    <Routes>
      {/* Ruta de Login */}
      <Route
        path="/login"
        element={
          isAuthenticated ? (
            <Navigate to="/menu" replace />
          ) : (
            <LoginPage onLogin={handleLogin} />
          )
        }
      />

      {/* Rutas protegidas por condición de componente */}
      <Route
        path="/menu"
        element={
          isAuthenticated ? (
            <MenuPage user={user} onLogout={handleLogout} />
          ) : (
            <Navigate to="/login" replace />
          )
        }
      />
      <Route
        path="/sum"
        element={
          isAuthenticated ? (
            <SumPage user={user} />
          ) : (
            <Navigate to="/login" replace />
          )
        }
      />
      <Route
        path="/calculator"
        element={
          isAuthenticated ? (
            <CalculatorPage />
          ) : (
            <Navigate to="/login" replace />
          )
        }
      />
      <Route
        path="/api"
        element={
          isAuthenticated ? <ApiPage /> : <Navigate to="/login" replace />
        }
      />
      <Route
        path="/form"
        element={
          isAuthenticated ? <FormPage /> : <Navigate to="/login" replace />
        }
      />

      {/* Redirección por defecto */}
      <Route
        path="*"
        element={<Navigate to={isAuthenticated ? '/menu' : '/login'} replace />}
      />
    </Routes>
  )
}
