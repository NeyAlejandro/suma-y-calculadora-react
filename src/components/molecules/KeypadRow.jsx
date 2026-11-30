import { Button } from '../atoms/index.js'

/**
 * Molécula KeypadRow: renderiza una fila de teclas de la calculadora a partir de configuración.
 */
export default function KeypadRow({ keys, onKeyPress }) {
  return (
    <div className="calc-row">
      {keys.map((keyConfig) => (
        <Button
          key={keyConfig.id}
          variant={keyConfig.variant}
          className={keyConfig.className || ''}
          aria-label={keyConfig.ariaLabel || keyConfig.label}
          onClick={() => onKeyPress(keyConfig)}
        >
          {keyConfig.label}
        </Button>
      ))}
    </div>
  )
}
