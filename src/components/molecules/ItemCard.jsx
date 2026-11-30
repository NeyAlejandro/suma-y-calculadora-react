import { Badge, Heading, Text } from '../atoms/index.js'

const STATUS_BADGE_MAP = {
  Alive: 'success',
  Dead: 'danger',
}

/**
 * Molécula ItemCard: tarjeta reutilizable para mostrar elementos de una API.
 */
export default function ItemCard({ item, onSelect }) {
  const badgeVariant = STATUS_BADGE_MAP[item.badge] || 'info'

  return (
    <button type="button" className="api-item-card" onClick={() => onSelect(item)}>
      <div className="api-item-image-wrap">
        <img src={item.image} alt={item.title} className="api-item-image" loading="lazy" />
        {item.badge && (
          <Badge variant={badgeVariant} className="api-item-badge">
            {item.badge}
          </Badge>
        )}
      </div>
      <div className="api-item-body">
        <Heading as="h3" size="sm" className="api-item-title">
          {item.title}
        </Heading>
        {item.subtitle && (
          <Text size="sm" muted className="api-item-subtitle">
            {item.subtitle}
          </Text>
        )}
      </div>
    </button>
  )
}
