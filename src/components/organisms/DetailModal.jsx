import { useEffect } from 'react'
import { Badge, Button, Heading, Text } from '../atoms/index.js'

/**
 * Organismo DetailModal: modal de detalle con botón [X], imagen a la izquierda
 * y lista de atributos iterada con .map() a la derecha.
 */
export default function DetailModal({ item, onClose }) {
  useEffect(() => {
    if (!item) return

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') onClose()
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [item, onClose])

  if (!item) return null

  return (
    <div
      className="modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="detail-modal-title"
      onClick={onClose}
    >
      <div className="modal-card card" onClick={(e) => e.stopPropagation()}>
        <Button
          variant="icon"
          onClick={onClose}
          className="modal-close-btn"
          aria-label="Cerrar modal"
        >
          ✕
        </Button>

        <div className="modal-content-grid">
          <div className="modal-image-col">
            <img src={item.image} alt={item.title} className="modal-image" />
          </div>

          <div className="modal-info-col">
            {item.badge && <Badge>{item.badge}</Badge>}
            <Heading as="h2" size="lg" id="detail-modal-title" className="modal-title">
              {item.title}
            </Heading>

            <dl className="modal-details-list">
              {(item.details || []).map((detail) => (
                <div key={detail.label} className="modal-detail-row">
                  <dt className="modal-detail-label">{detail.label}</dt>
                  <dd className="modal-detail-value">
                    <Text as="span" size="sm">
                      {detail.value}
                    </Text>
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </div>
    </div>
  )
}
