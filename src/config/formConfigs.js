import { z } from 'zod'

/**
 * Configuración de campos para LoginPage (modo controlado).
 */
export const LOGIN_FIELDS = [
  {
    name: 'username',
    label: 'Username',
    type: 'text',
    placeholder: 'Username',
    autoComplete: 'username',
  },
  {
    name: 'password',
    label: 'Pass',
    type: 'password',
    placeholder: 'Pass',
    autoComplete: 'current-password',
  },
]

export const LOGIN_INITIAL_VALUES = {
  username: '',
  password: '',
}

export function validateLoginValues({ username, password }) {
  if (!username.trim() || !password.trim()) {
    return 'Por favor ingresa tu Username y tu Pass para continuar.'
  }
  if (password.trim().length < 3) {
    return 'La contraseña debe tener al menos 3 caracteres.'
  }
  return ''
}

/**
 * Configuración de campos para SumPage (modo controlado con operador central).
 */
export const SUM_FIELD_ROWS = [
  {
    id: 'sum-inputs',
    className: 'sum-top-row',
    fields: [
      {
        name: 'num1',
        label: 'Num 1',
        type: 'number',
        step: 'any',
        placeholder: 'Num 1',
        inputClassName: 'sum-input',
      },
      {
        id: 'plus-symbol',
        type: 'symbol',
        content: '+',
        className: 'sum-plus-symbol',
      },
      {
        name: 'num2',
        label: 'Num 2',
        type: 'number',
        step: 'any',
        placeholder: 'Num 2',
        inputClassName: 'sum-input',
      },
    ],
  },
]

/**
 * Esquema Zod, valores por defecto y configuración de campos para FormPage (react-hook-form + Zod).
 */
export const COMPLETE_FORM_SCHEMA = z.object({
  radioOption: z.enum(['opcion1', 'opcion2', 'opcion3'], {
    errorMap: () => ({ message: 'Selecciona una opción' }),
  }),
  checkboxes: z.array(z.string()).min(1, 'Selecciona al menos una casilla'),
  accepted: z.boolean().refine((val) => val === true, 'Debes aceptar este campo'),
  name: z.string().trim().min(3, 'Mínimo 3 caracteres'),
  email: z.string().trim().email('Correo inválido'),
  selectOption: z.string().min(1, 'Selecciona un elemento de la lista'),
  textArea: z
    .string()
    .trim()
    .min(10, 'Escribe al menos 10 caracteres')
    .max(300, 'Máximo 300 caracteres'),
})

export const COMPLETE_FORM_DEFAULT_VALUES = {
  radioOption: 'opcion1',
  checkboxes: [],
  accepted: false,
  name: '',
  email: '',
  selectOption: '',
  textArea: '',
}

export const COMPLETE_FORM_ROWS = [
  {
    id: 'choices-row',
    className: 'form-grid-row',
    fields: [
      {
        id: 'radio-box',
        type: 'group-box',
        fields: [
          {
            name: 'radioOption',
            label: 'Radio Buttons',
            type: 'radio-group',
            options: [
              { value: 'opcion1', label: 'Opción 1' },
              { value: 'opcion2', label: 'Opción 2' },
              { value: 'opcion3', label: 'Opción 3' },
            ],
          },
        ],
      },
      {
        id: 'checkbox-box',
        type: 'group-box',
        fields: [
          {
            name: 'checkboxes',
            label: 'Checkboxes',
            type: 'checkbox-group',
            options: [
              { value: 'itemA', label: 'Casilla A' },
              { value: 'itemB', label: 'Casilla B' },
            ],
          },
          {
            name: 'accepted',
            label: 'Aceptar campo obligatorio',
            type: 'checkbox',
            className: 'form-single-checkbox',
          },
        ],
      },
    ],
  },
  {
    id: 'identity-row',
    className: 'form-grid-row',
    fields: [
      {
        name: 'name',
        label: 'Nombre',
        type: 'text',
        placeholder: 'Tu nombre',
      },
      {
        name: 'email',
        label: 'Correo',
        type: 'email',
        placeholder: 'correo@dominio.com',
      },
    ],
  },
  {
    id: 'details-row',
    className: 'form-grid-row',
    fields: [
      {
        name: 'selectOption',
        label: 'Select [ v ]',
        type: 'select',
        placeholder: 'Selecciona una opción',
        options: [
          { value: 'elemento1', label: 'Elemento 1' },
          { value: 'elemento2', label: 'Elemento 2' },
          { value: 'elemento3', label: 'Elemento 3' },
        ],
      },
      {
        name: 'textArea',
        label: '[ TextArea ]',
        type: 'textarea',
        rows: 4,
        placeholder: 'Escribe al menos 10 caracteres...',
      },
    ],
  },
]
