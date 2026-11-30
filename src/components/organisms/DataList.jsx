import { ErrorText, Text } from '../atoms/index.js'
import { ItemCard } from '../molecules/index.js'

/**
 * Organismo DataList: grilla responsive de tarjetas de datos con estados de carga, error y vacío.
 */
export default function DataList({
  items = [],
  loading = false,
  error = '',
  emptyMessage = 'No se encontraron resultados para tu búsqueda.',
  onSelectItem,
}) {
  if (error) {
    return <ErrorText message={error} variant="banner" />
  }

  if (loading) {
    return (
      <div className="api-state-box" role="status" aria-live="polite">
        <div className="spinner" aria-hidden="true" />
        <Text muted>Cargando resultados...</Text>
      </div>
    )
  }

  if (items.length === 0) {
    return (
      <div className="api-state-box">
        <Text muted>{emptyMessage}</Text>
      </div>
    )
  }

  return (
    <div className="api-grid">
      {items.map((item) => (
        <ItemCard key={item.id} item={item} onSelect={onSelectItem} />
      ))}
    </div>
  )
}
