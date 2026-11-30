/**
 * Utilidades matemáticas puras compartidas por SumPage y CalculatorPage.
 */

const PRECISION_DECIMALS = 6

export function roundFloat(value, decimals = PRECISION_DECIMALS) {
  return Number(Number(value).toFixed(decimals))
}

export function sumNumbers(values) {
  const parsed = values.map((val) => {
    if (String(val).trim() === '') return null
    const num = Number(val)
    return Number.isNaN(num) ? NaN : num
  })

  if (parsed.some((n) => n === null)) {
    return { ok: false, error: 'Por favor ingresa ambos números (Num 1 y Num 2).' }
  }

  if (parsed.some((n) => Number.isNaN(n))) {
    return { ok: false, error: 'Los valores ingresados deben ser números válidos.' }
  }

  const total = parsed.reduce((acc, n) => acc + n, 0)
  return { ok: true, value: roundFloat(total) }
}

export function evaluateBinaryOperation(left, operator, right) {
  const a = Number(left)
  const b = Number(right)

  if (Number.isNaN(a) || Number.isNaN(b)) {
    return { ok: false, error: 'Error' }
  }

  switch (operator) {
    case '+':
      return { ok: true, value: roundFloat(a + b) }
    case '-':
      return { ok: true, value: roundFloat(a - b) }
    case '×':
    case '*':
      return { ok: true, value: roundFloat(a * b) }
    case '÷':
    case '/':
      if (b === 0) {
        return { ok: false, error: 'Error: Div / 0' }
      }
      return { ok: true, value: roundFloat(a / b) }
    default:
      return { ok: true, value: b }
  }
}
