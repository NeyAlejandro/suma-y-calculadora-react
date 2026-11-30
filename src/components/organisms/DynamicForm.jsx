import { Button, ErrorText } from '../atoms/index.js'
import { FormField } from '../molecules/index.js'

/**
 * Organismo DynamicForm: motor declarativo de formularios reutilizable.
 * - Soporta campos planos (`fields`) o filas estructuradas (`rows`) con `.map()`.
 * - Soporta bloques agrupados (`type: 'group-box'`) y separadores visuales (`type: 'symbol'`).
 * - Compatible tanto con estado controlado (`values` + `onChange`) como con `react-hook-form` (`register` + `errors`).
 */
export default function DynamicForm({
  fields = [],
  rows = [],
  values,
  onChange,
  register,
  errors = {},
  formError = '',
  onSubmit,
  submitLabel = 'Enviar',
  submitVariant = 'primary',
  submitAlign = 'stretch',
  footer = null,
  noValidate = false,
  className = '',
}) {
  const renderFieldItem = (item) => {
    if (item.type === 'symbol') {
      return (
        <div key={item.id} className={item.className || ''}>
          {item.content}
        </div>
      )
    }

    if (item.type === 'group-box') {
      return (
        <div key={item.id} className="form-box">
          {item.fields.map((subField) => renderFieldItem(subField))}
        </div>
      )
    }

    const fieldError = errors[item.name]?.message || (typeof errors[item.name] === 'string' ? errors[item.name] : '')
    const registerProps = register ? register(item.name) : {}

    return (
      <FormField
        key={item.name}
        field={item}
        value={values ? values[item.name] : undefined}
        onChange={onChange}
        registerProps={registerProps}
        error={fieldError}
      />
    )
  }

  return (
    <form onSubmit={onSubmit} noValidate={noValidate} className={`dynamic-form ${className}`.trim()}>
      {rows.length > 0
        ? rows.map((row) => (
            <div key={row.id} className={row.className || 'form-grid-row'}>
              {row.fields.map((item) => renderFieldItem(item))}
            </div>
          ))
        : fields.map((item) => renderFieldItem(item))}

      <ErrorText message={formError} variant="banner" />

      {footer !== null ? (
        footer
      ) : (
        <div className={`form-submit-row form-submit-${submitAlign}`}>
          <Button
            type="submit"
            variant={submitVariant}
            fullWidth={submitAlign === 'stretch'}
          >
            {submitLabel}
          </Button>
        </div>
      )}
    </form>
  )
}
