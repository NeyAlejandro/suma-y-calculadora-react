import { Link } from 'react-router-dom'

/**
 * TAREA #6 - Responsable: @CristoferCaleroC (Persona 3)
 * Segun el diagrama de la pizarra (abajo a la izquierda):
 * - Librerías: React Hook Form + Zod (@hookform/resolvers/zod)
 * - Elementos dibujados en la pizarra:
 *   1. Radio buttons (o ○ ○ ○)
 *   2. Checkboxes (☑)
 *   3. Text box (Input de texto / email / etc.)
 *   4. Select / Dropdown ([ v ])
 *   5. TextArea ([ TextArea ])
 *   6. Botón [Submit] con validación Zod y visualización de los datos enviados.
 */
export default function FormPage() {
  // TODO (@CristoferCaleroC): Definir esquema Zod y conectar useForm de React Hook Form con todos los controles del diagrama
  return (
    <div className="page-container">
      <div className="card">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
          <h1>Formulario Completo (React Hook Form + Zod)</h1>
          <Link to="/menu" className="btn btn-secondary">Volver al Menú</Link>
        </div>
        <p>TODO (@CristoferCaleroC): Implementar formulario con Radio, Checkbox, TextBox, Select, TextArea y Submit validado con Zod.</p>
      </div>
    </div>
  )
}
