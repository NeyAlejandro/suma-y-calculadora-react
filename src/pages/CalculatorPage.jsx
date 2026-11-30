import { CalculatorGrid } from '../components/organisms/index.js'
import { FullScreenLayout } from '../components/templates/index.js'
import { CALCULATOR_KEY_ROWS } from '../config/calculatorKeys.js'
import { useCalculator } from '../hooks/index.js'

/**
 * Página Calculadora Full Screen (100vw x 100vh):
 * Genera toda la grilla de teclas dinámicamente desde CALCULATOR_KEY_ROWS con .map().
 */
export default function CalculatorPage() {
  const { displayValue, expression, hasError, handleKeyPress } = useCalculator()

  return (
    <FullScreenLayout
      badge="Módulo Calculator"
      title="Calculadora Full Screen"
      backLabel="Volver al Menú"
    >
      <CalculatorGrid
        expression={expression}
        displayValue={displayValue}
        hasError={hasError}
        keyRows={CALCULATOR_KEY_ROWS}
        onKeyPress={handleKeyPress}
      />
    </FullScreenLayout>
  )
}
