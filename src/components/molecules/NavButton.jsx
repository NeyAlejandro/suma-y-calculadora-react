import { Button } from '../atoms/index.js'

/**
 * Molécula NavButton: opción de menú renderizada usando el átomo polimórfico Button (Link).
 */
export default function NavButton({ to, title, description }) {
  return (
    <Button to={to} variant="nav">
      <span className="menu-option-title">{title}</span>
      {description && <span className="menu-option-desc">{description}</span>}
    </Button>
  )
}
