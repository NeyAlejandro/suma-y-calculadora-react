import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { ResultCard } from '../components/molecules/index.js'
import { DynamicForm } from '../components/organisms/index.js'
import { MainLayout } from '../components/templates/index.js'
import {
  COMPLETE_FORM_DEFAULT_VALUES,
  COMPLETE_FORM_ROWS,
  COMPLETE_FORM_SCHEMA,
} from '../config/formConfigs.js'

/**
 * Página de Formulario Avanzado (React Hook Form + Zod):
 * Elimina toda duplicación de campos y estilos inline delegando el renderizado a DynamicForm.
 */
export default function FormPage() {
  const [submittedData, setSubmittedData] = useState(null)

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(COMPLETE_FORM_SCHEMA),
    defaultValues: COMPLETE_FORM_DEFAULT_VALUES,
  })

  const handleReset = () => {
    reset()
    setSubmittedData(null)
  }

  return (
    <MainLayout
      badge="Módulo Form"
      title="Formulario Completo (React Hook Form + Zod)"
      backLabel="Volver al Menú"
      maxWidth="820px"
    >
      <DynamicForm
        rows={COMPLETE_FORM_ROWS}
        register={register}
        errors={errors}
        onSubmit={handleSubmit(setSubmittedData)}
        submitLabel="Submit"
        submitAlign="end"
        noValidate
      />

      {submittedData && (
        <ResultCard
          variant="success"
          title="Datos enviados"
          actionLabel="Limpiar formulario"
          onAction={handleReset}
        >
          <pre className="result-json">{JSON.stringify(submittedData, null, 2)}</pre>
        </ResultCard>
      )}
    </MainLayout>
  )
}
