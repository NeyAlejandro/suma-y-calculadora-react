import { Button, Input, Text } from '../atoms/index.js'

/**
 * Molécula SearchBar: barra de búsqueda con soporte visual para Debounce y botón limpiar.
 */
export default function SearchBar({
  value,
  onChange,
  placeholder = 'Buscar...',
  isDebouncing = false,
  statusText = '',
}) {
  return (
    <div className="search-bar-wrapper">
      <div className="search-bar">
        <span className="search-bar-icon" aria-hidden="true">
          🔍
        </span>
        <Input
          type="text"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
          aria-label={placeholder}
          className="search-bar-input"
        />
        {value && (
          <Button
            variant="secondary"
            onClick={() => onChange('')}
            className="search-bar-clear"
            aria-label="Limpiar búsqueda"
          >
            ✕
          </Button>
        )}
      </div>
      {(isDebouncing || statusText) && (
        <Text size="sm" muted className="search-bar-status">
          {isDebouncing ? 'Esperando que termines de escribir (Debounce)...' : statusText}
        </Text>
      )}
    </div>
  )
}
