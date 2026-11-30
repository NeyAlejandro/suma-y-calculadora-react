import { ErrorText, Label } from '../atoms/index.js'

/**
 * Molécula ChoiceGroup: renderiza dinámicamente grupos de radio buttons o checkboxes con .map().
 */
export default function ChoiceGroup({
  name,
  label,
  type = 'radio',
  options = [],
  registerProps = {},
  value,
  onChange,
  error,
}) {
  const handleControlledChange = (optionValue, checked) => {
    if (type === 'radio') {
      onChange(name, optionValue)
      return
    }
    const currentList = Array.isArray(value) ? value : []
    const nextList = checked
      ? [...currentList, optionValue]
      : currentList.filter((item) => item !== optionValue)
    onChange(name, nextList)
  }

  return (
    <div className="form-group">
      {label && <Label as="span">{label}</Label>}
      <div className="choice-inline-group">
        {options.map((option) => {
          const controlledProps =
            onChange !== undefined
              ? {
                  checked:
                    type === 'radio'
                      ? value === option.value
                      : Array.isArray(value) && value.includes(option.value),
                  onChange: (e) => handleControlledChange(option.value, e.target.checked),
                }
              : {}

          return (
            <label key={option.value} className="choice-item">
              <input
                type={type}
                value={option.value}
                {...registerProps}
                {...controlledProps}
              />
              <span>{option.label}</span>
            </label>
          )
        })}
      </div>
      <ErrorText message={error} />
    </div>
  )
}
