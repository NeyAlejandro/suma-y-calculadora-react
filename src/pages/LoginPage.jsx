import { useState } from 'react'
import { AuthLayout } from '../components/templates/index.js'
import { DynamicForm } from '../components/organisms/index.js'
import {
  LOGIN_FIELDS,
  LOGIN_INITIAL_VALUES,
  validateLoginValues,
} from '../config/formConfigs.js'

/**
 * Página de Login refactorizada con Atomic Design:
 * Conecta el estado local y validación con AuthLayout + DynamicForm.
 */
export default function LoginPage({ onLogin }) {
  const [values, setValues] = useState(LOGIN_INITIAL_VALUES)
  const [error, setError] = useState('')

  const handleChange = (name, value) => {
    setValues((prev) => ({ ...prev, [name]: value }))
    if (error) setError('')
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    const validationError = validateLoginValues(values)

    if (validationError) {
      setError(validationError)
      return
    }

    setError('')
    onLogin(values.username)
  }

  return (
    <AuthLayout
      badge="Acceso al Sistema"
      title="Login"
      subtitle="Ingresa tus credenciales para desbloquear el menú"
      maxWidth="400px"
    >
      <DynamicForm
        fields={LOGIN_FIELDS}
        values={values}
        onChange={handleChange}
        formError={error}
        onSubmit={handleSubmit}
        submitLabel="Button (Iniciar Sesión)"
        submitVariant="pill"
        submitAlign="stretch"
      />
    </AuthLayout>
  )
}
