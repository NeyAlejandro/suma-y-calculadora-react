import { ErrorText, Input, Label } from '../atoms/index.js'
import ChoiceGroup from './ChoiceGroup.jsx'

/**
 * Molécula FormField: une Label + control (Input/Select/TextArea/Checkbox/ChoiceGroup) + ErrorText.
 * Funciona tanto en modo controlado (value + onChange) como con react-hook-form (registerProps).
 */
export default function FormField({
  field,
  value,
  onChange,
  registerProps = {},
  error,
}) {
  const {
    name,
    label,
    type = 'text',
    placeholder,
    options,
    rows,
    step,
    autoComplete,
    className = '',
    inputClassName = '',
  } = field

  if (type === 'radio-group' || type === 'checkbox-group') {
    return (
      <ChoiceGroup
        name={name}
        label={label}
        type={type === 'radio-group' ? 'radio' : 'checkbox'}
        options={options}
        registerProps={registerProps}
        value={value}
        onChange={onChange}
        error={error}
      />
    )
  }

  if (type === 'checkbox') {
    const controlledProps =
      onChange !== undefined
        ? {
            checked: Boolean(value),
            onChange: (e) => onChange(name, e.target.checked),
          }
        : {}

    return (
      <div className={`form-group ${className}`.trim()}>
        <label className="choice-item">
          <input id={name} type="checkbox" {...registerProps} {...controlledProps} />
          <span>{label}</span>
        </label>
        <ErrorText message={error} />
      </div>
    )
  }

  const controlledProps =
    onChange !== undefined
      ? {
          value: value ?? '',
          onChange: (e) => onChange(name, e.target.value),
        }
      : {}

  return (
    <div className={`form-group ${className}`.trim()}>
      <Label htmlFor={name}>{label}</Label>
      <Input
        id={name}
        type={type}
        placeholder={placeholder}
        options={options}
        rows={rows}
        step={step}
        autoComplete={autoComplete}
        hasError={Boolean(error)}
        className={inputClassName}
        {...registerProps}
        {...controlledProps}
      />
      <ErrorText message={error} />
    </div>
  )
}
