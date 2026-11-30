import { useState, useCallback } from 'react'
import { sumNumbers } from '../utils/math.js'

const INITIAL_VALUES = { num1: '', num2: '' }

/**
 * Custom hook que encapsula el estado, validación y cálculo del módulo SUM.
 */
export function useSum() {
  const [values, setValues] = useState(INITIAL_VALUES)
  const [result, setResult] = useState(null)
  const [error, setError] = useState('')

  const handleChange = useCallback((name, value) => {
    setValues((prev) => ({ ...prev, [name]: value }))
    setError('')
  }, [])

  const handleCalculate = useCallback(
    (e) => {
      e.preventDefault()
      const outcome = sumNumbers([values.num1, values.num2])

      if (!outcome.ok) {
        setError(outcome.error)
        setResult(null)
        return
      }

      setError('')
      setResult(outcome.value)
    },
    [values],
  )

  const handleReset = useCallback(() => {
    setValues(INITIAL_VALUES)
    setResult(null)
    setError('')
  }, [])

  const hasContent = values.num1 !== '' || values.num2 !== '' || result !== null

  return {
    values,
    result,
    error,
    hasContent,
    handleChange,
    handleCalculate,
    handleReset,
  }
}
