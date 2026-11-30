/**
 * Configuración declarativa de las teclas de la calculadora full-screen.
 * Cada fila se renderiza dinámicamente con .map() usando KeypadRow y el átomo Button.
 */
export const CALCULATOR_KEY_ROWS = [
  {
    id: 'row-1',
    keys: [
      { id: 'reset', label: 'Reset', action: 'reset', variant: 'calc-danger', ariaLabel: 'Reiniciar calculadora' },
      { id: 'div', label: '÷', value: '÷', action: 'operator', variant: 'calc-operator', ariaLabel: 'Dividir' },
      { id: 'mul', label: '×', value: '×', action: 'operator', variant: 'calc-operator', ariaLabel: 'Multiplicar' },
      { id: 'del', label: '⌫', action: 'backspace', variant: 'calc-operator', ariaLabel: 'Borrar último dígito' },
    ],
  },
  {
    id: 'row-2',
    keys: [
      { id: '7', label: '7', value: '7', action: 'digit', variant: 'calc-key' },
      { id: '8', label: '8', value: '8', action: 'digit', variant: 'calc-key' },
      { id: '9', label: '9', value: '9', action: 'digit', variant: 'calc-key' },
      { id: 'sub', label: '-', value: '-', action: 'operator', variant: 'calc-operator', ariaLabel: 'Restar' },
    ],
  },
  {
    id: 'row-3',
    keys: [
      { id: '4', label: '4', value: '4', action: 'digit', variant: 'calc-key' },
      { id: '5', label: '5', value: '5', action: 'digit', variant: 'calc-key' },
      { id: '6', label: '6', value: '6', action: 'digit', variant: 'calc-key' },
      { id: 'add', label: '+', value: '+', action: 'operator', variant: 'calc-operator', ariaLabel: 'Sumar' },
    ],
  },
  {
    id: 'row-4',
    keys: [
      { id: '1', label: '1', value: '1', action: 'digit', variant: 'calc-key' },
      { id: '2', label: '2', value: '2', action: 'digit', variant: 'calc-key' },
      { id: '3', label: '3', value: '3', action: 'digit', variant: 'calc-key' },
      {
        id: 'eq',
        label: '=',
        action: 'equals',
        variant: 'calc-equals',
        className: 'calc-key-tall',
        ariaLabel: 'Calcular resultado',
      },
    ],
  },
  {
    id: 'row-5',
    keys: [
      { id: '00', label: '00', value: '00', action: 'digit', variant: 'calc-key' },
      { id: '0', label: '0', value: '0', action: 'digit', variant: 'calc-key' },
      { id: 'dot', label: '.', value: '.', action: 'decimal', variant: 'calc-key', ariaLabel: 'Punto decimal' },
    ],
  },
]
