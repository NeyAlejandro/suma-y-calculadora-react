import { KeypadRow } from '../molecules/index.js'

/**
 * Organismo CalculatorGrid: pantalla superior de expresión/resultado + grilla de botones 4x5.
 */
export default function CalculatorGrid({
  expression,
  displayValue,
  hasError = false,
  keyRows = [],
  onKeyPress,
}) {
  return (
    <section className="calc-shell" aria-label="Calculadora">
      <div className="calc-display" aria-live="polite">
        <span className="calc-expression">{expression || '\u00A0'}</span>
        <span className={`calc-value ${hasError ? 'calc-value-error' : ''}`.trim()}>
          {displayValue}
        </span>
      </div>

      <div className="calc-keypad">
        {keyRows.map((row) => (
          <KeypadRow key={row.id} keys={row.keys} onKeyPress={onKeyPress} />
        ))}
      </div>
    </section>
  )
}
