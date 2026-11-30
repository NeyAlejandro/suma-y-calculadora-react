import { useState } from 'react'
import { SearchBar } from '../components/molecules/index.js'
import { DataList, DetailModal } from '../components/organisms/index.js'
import { MainLayout } from '../components/templates/index.js'
import { RICK_MORTY_API_URL, mapCharacterList } from '../config/apiConfig.js'
import { useApiSearch } from '../hooks/index.js'

/**
 * Página de Consumo de API con Debounce y Modal:
 * Reutiliza MainLayout, SearchBar, DataList, DetailModal y el custom hook useApiSearch.
 */
export default function ApiPage() {
  const [selectedItem, setSelectedItem] = useState(null)

  const {
    query,
    setQuery,
    debouncedQuery,
    items,
    loading,
    error,
    isDebouncing,
  } = useApiSearch({
    baseUrl: RICK_MORTY_API_URL,
    queryParam: 'name',
    debounceMs: 450,
    mapResponse: mapCharacterList,
  })

  const statusText = loading
    ? ''
    : debouncedQuery
      ? `${items.length} resultado(s) para "${debouncedQuery}"`
      : `Mostrando ${items.length} personajes (Rick & Morty API)`

  return (
    <MainLayout
      badge="Módulo API"
      title="Consumo de API (Debounce y Modal)"
      backLabel="Volver al Menú"
      maxWidth="1040px"
    >
      <SearchBar
        value={query}
        onChange={setQuery}
        placeholder="Buscar personaje con Debounce (ej. Rick, Morty, Summer)..."
        isDebouncing={isDebouncing}
        statusText={statusText}
      />

      <DataList
        items={items}
        loading={loading}
        error={error}
        emptyMessage={
          debouncedQuery
            ? `No se encontraron personajes para "${debouncedQuery}".`
            : 'No hay resultados disponibles.'
        }
        onSelectItem={setSelectedItem}
      />

      <DetailModal item={selectedItem} onClose={() => setSelectedItem(null)} />
    </MainLayout>
  )
}
