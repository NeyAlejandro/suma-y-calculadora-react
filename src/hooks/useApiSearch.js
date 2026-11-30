import { useState, useEffect } from 'react'
import { useDebounce } from './useDebounce.js'

/**
 * Custom hook reutilizable para consumir APIs con búsqueda debounced y cancelación.
 */
export function useApiSearch({ baseUrl, queryParam = 'name', debounceMs = 450, mapResponse }) {
  const [query, setQuery] = useState('')
  const [items, setItems] = useState([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const debouncedQuery = useDebounce(query.trim(), debounceMs)

  useEffect(() => {
    const controller = new AbortController()

    async function fetchData() {
      setLoading(true)
      setError('')

      const url = debouncedQuery
        ? `${baseUrl}?${encodeURIComponent(queryParam)}=${encodeURIComponent(debouncedQuery)}`
        : baseUrl

      try {
        const response = await fetch(url, { signal: controller.signal })

        if (response.status === 404) {
          setItems([])
          setLoading(false)
          return
        }

        if (!response.ok) {
          throw new Error(`Error HTTP ${response.status} al consultar la API.`)
        }

        const data = await response.json()
        setItems(mapResponse ? mapResponse(data) : data)
      } catch (err) {
        if (err.name === 'AbortError') return
        setError(err.message || 'No se pudieron cargar los datos de la API.')
        setItems([])
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false)
        }
      }
    }

    fetchData()

    return () => controller.abort()
  }, [baseUrl, debouncedQuery, mapResponse, queryParam])

  return {
    query,
    setQuery,
    debouncedQuery,
    items,
    loading,
    error,
    isDebouncing: query.trim() !== debouncedQuery,
  }
}
