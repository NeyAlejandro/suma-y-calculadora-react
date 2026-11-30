import { useState, useEffect, useCallback } from 'react'
import { evaluateBinaryOperation } from '../utils/math.js'

const KEYBOARD_MAP = {
  '+': { action: 'operator', value: '+' },
  '-': { action: 'operator', value: '-' },
  '*': { action: 'operator', value: '×' },
  '/': { action: 'operator', value: '÷' },
  Enter: { action: 'equals' },
  '=': { action: 'equals' },
  Backspace: { action: 'backspace' },
  Escape: { action: 'reset' },
  '.': { action: 'decimal', value: '.' },
}

/**
 * Custom hook para la lógica de la calculadora full-screen.
 */
export function useCalculator() {
  const [current, setCurrent] = useState('0')
  const [previous, setPrevious] = useState(null)
  const [operator, setOperator] = useState(null)
  const [expression, setExpression] = useState('')
  const [overwrite, setOverwrite] = useState(false)
  const [hasError, setHasError] = useState(false)

  const reset = useCallback(() => {
    setCurrent('0')
    setPrevious(null)
    setOperator(null)
    setExpression('')
    setOverwrite(false)
    setHasError(false)
  }, [])

  const inputDigit = useCallback(
    (digit) => {
      if (hasError) {
        setHasError(false)
        setPrevious(null)
        setOperator(null)
        setExpression('')
        setCurrent(digit === '00' ? '0' : digit)
        setOverwrite(false)
        return
      }

      if (overwrite) {
        setCurrent(digit === '00' ? '0' : digit)
        setOverwrite(false)
        return
      }

      setCurrent((prev) => {
        if (prev === '0') {
          return digit === '00' || digit === '0' ? '0' : digit
        }
        return `${prev}${digit}`
      })
    },
    [hasError, overwrite],
  )

  const inputDecimal = useCallback(() => {
    if (hasError) {
      reset()
      setCurrent('0.')
      return
    }

    if (overwrite) {
      setCurrent('0.')
      setOverwrite(false)
      return
    }

    setCurrent((prev) => (prev.includes('.') ? prev : `${prev}.`))
  }, [hasError, overwrite, reset])

  const backspace = useCallback(() => {
    if (hasError || overwrite) {
      reset()
      return
    }

    setCurrent((prev) => (prev.length > 1 ? prev.slice(0, -1) : '0'))
  }, [hasError, overwrite, reset])

  const chooseOperator = useCallback(
    (nextOperator) => {
      if (hasError) {
        reset()
        return
      }

      if (operator && previous !== null && !overwrite) {
        const outcome = evaluateBinaryOperation(previous, operator, current)
        if (!outcome.ok) {
          setCurrent(outcome.error)
          setExpression(`${previous} ${operator} ${current} =`)
          setPrevious(null)
          setOperator(null)
          setHasError(true)
          setOverwrite(true)
          return
        }
        const computed = String(outcome.value)
        setCurrent(computed)
        setPrevious(computed)
        setOperator(nextOperator)
        setExpression(`${computed} ${nextOperator}`)
        setOverwrite(true)
        return
      }

      setPrevious(current)
      setOperator(nextOperator)
      setExpression(`${current} ${nextOperator}`)
      setOverwrite(true)
    },
    [current, hasError, operator, overwrite, previous, reset],
  )

  const calculate = useCallback(() => {
    if (hasError || !operator || previous === null) return

    const outcome = evaluateBinaryOperation(previous, operator, current)
    setExpression(`${previous} ${operator} ${current} =`)

    if (!outcome.ok) {
      setCurrent(outcome.error)
      setHasError(true)
    } else {
      setCurrent(String(outcome.value))
      setHasError(false)
    }

    setPrevious(null)
    setOperator(null)
    setOverwrite(true)
  }, [current, hasError, operator, previous])

  const handleKeyPress = useCallback(
    (keyConfig) => {
      switch (keyConfig.action) {
        case 'digit':
          inputDigit(keyConfig.value)
          break
        case 'decimal':
          inputDecimal()
          break
        case 'operator':
          chooseOperator(keyConfig.value)
          break
        case 'equals':
          calculate()
          break
        case 'backspace':
          backspace()
          break
        case 'reset':
          reset()
          break
        default:
          break
      }
    },
    [backspace, calculate, chooseOperator, inputDecimal, inputDigit, reset],
  )

  useEffect(() => {
    const onKeyDown = (event) => {
      if (event.key >= '0' && event.key <= '9') {
        event.preventDefault()
        handleKeyPress({ action: 'digit', value: event.key })
        return
      }

      const mapped = KEYBOARD_MAP[event.key]
      if (mapped) {
        event.preventDefault()
        handleKeyPress(mapped)
      }
    }

    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [handleKeyPress])

  return {
    displayValue: current,
    expression,
    hasError,
    handleKeyPress,
  }
}
