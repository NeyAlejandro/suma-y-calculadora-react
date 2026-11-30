import { Button } from '../components/atoms/index.js'
import { ResultCard } from '../components/molecules/index.js'
import { DynamicForm } from '../components/organisms/index.js'
import { MainLayout } from '../components/templates/index.js'
import { SUM_FIELD_ROWS } from '../config/formConfigs.js'
import { useSum } from '../hooks/index.js'

/**
 * Página SUM refactorizada con Atomic Design:
 * Reutiliza MainLayout, DynamicForm, ResultCard, Button y el custom hook useSum.
 */
export default function SumPage() {
  const {
    values,
    result,
    error,
    hasContent,
    handleChange,
    handleCalculate,
    handleReset,
  } = useSum()

  const sumFooter = (
    <div className="sum-bottom-row">
      <ResultCard label="Resultado" value={result} />

      <div className="sum-actions">
        <Button type="submit" className="sum-submit-btn">
          Button (Sumar)
        </Button>
        {hasContent && (
          <Button variant="secondary" onClick={handleReset} className="sum-clear-btn">
            Limpiar
          </Button>
        )}
      </div>
    </div>
  )

  return (
    <MainLayout
      badge="Módulo SUM"
      title="Suma de Dos Números"
      centered
      maxWidth="560px"
    >
      <DynamicForm
        rows={SUM_FIELD_ROWS}
        values={values}
        onChange={handleChange}
        formError={error}
        onSubmit={handleCalculate}
        footer={sumFooter}
      />
    </MainLayout>
  )
}
