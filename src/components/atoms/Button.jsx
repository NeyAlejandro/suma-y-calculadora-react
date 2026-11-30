import { Link } from 'react-router-dom'

const VARIANT_CLASSES = {
  primary: 'btn',
  secondary: 'btn btn-secondary',
  pill: 'btn btn-login',
  nav: 'menu-option-btn',
  'calc-key': 'calc-btn',
  'calc-operator': 'calc-btn calc-btn-operator',
  'calc-danger': 'calc-btn calc-btn-danger',
  'calc-equals': 'calc-btn calc-btn-equals',
  icon: 'btn btn-secondary btn-icon',
}

/**
 * Átomo Button polimórfico: renderiza <Link> si recibe `to`, o <button> por defecto.
 */
export default function Button({
  children,
  to,
  type = 'button',
  variant = 'primary',
  fullWidth = false,
  className = '',
  ...rest
}) {
  const baseClass = VARIANT_CLASSES[variant] || VARIANT_CLASSES.primary
  const widthClass = fullWidth ? 'btn-full' : ''
  const combinedClass = `${baseClass} ${widthClass} ${className}`.trim()

  if (to) {
    return (
      <Link to={to} className={combinedClass} {...rest}>
        {children}
      </Link>
    )
  }

  return (
    <button type={type} className={combinedClass} {...rest}>
      {children}
    </button>
  )
}
