import { forwardRef } from 'react'

/**
 * Átomo Input unificado con forwardRef para compatibilidad total con react-hook-form y estado controlado.
 * Soporta inputs estándar, <select> y <textarea>.
 */
const Input = forwardRef(function Input(
  { type = 'text', options = [], placeholder, className = '', hasError = false, ...rest },
  ref,
) {
  const errorClass = hasError ? 'input-box-error' : ''

  if (type === 'select') {
    return (
      <select ref={ref} className={`input-box ${errorClass} ${className}`.trim()} {...rest}>
        {placeholder && <option value="">{placeholder}</option>}
        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
    )
  }

  if (type === 'textarea') {
    return (
      <textarea
        ref={ref}
        placeholder={placeholder}
        className={`input-box input-textarea ${errorClass} ${className}`.trim()}
        {...rest}
      />
    )
  }

  return (
    <input
      ref={ref}
      type={type}
      placeholder={placeholder}
      className={`input-box ${errorClass} ${className}`.trim()}
      {...rest}
    />
  )
})

export default Input
