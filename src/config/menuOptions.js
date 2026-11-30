/**
 * Arreglo declarativo de las opciones del Menú Principal.
 * Se itera dinámicamente con .map() en NavigationMenu.
 */
export const MENU_OPTIONS = [
  {
    to: '/sum',
    title: 'SUM',
    description: 'Suma de dos números (Num 1 + Num 2)',
  },
  {
    to: '/calculator',
    title: 'Calculator',
    description: 'Calculadora básica a pantalla completa',
  },
  {
    to: '/api',
    title: 'Api',
    description: 'Consumo de API con Debounce y Modal',
  },
  {
    to: '/form',
    title: 'Form',
    description: 'Formulario con React Hook Form + Zod',
  },
]
