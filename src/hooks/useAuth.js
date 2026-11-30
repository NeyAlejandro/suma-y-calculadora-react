import { useState, useEffect, useCallback } from 'react'

const STORAGE_KEY = 'auth_user'

/**
 * Custom hook para centralizar la autenticación y su persistencia en sessionStorage.
 */
export function useAuth() {
  const [user, setUser] = useState(() => sessionStorage.getItem(STORAGE_KEY) || null)

  useEffect(() => {
    if (user) {
      sessionStorage.setItem(STORAGE_KEY, user)
    } else {
      sessionStorage.removeItem(STORAGE_KEY)
    }
  }, [user])

  const login = useCallback((username) => {
    setUser(username.trim())
  }, [])

  const logout = useCallback(() => {
    setUser(null)
  }, [])

  return {
    user,
    isAuthenticated: Boolean(user),
    login,
    logout,
  }
}
