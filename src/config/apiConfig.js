/**
 * Configuración del módulo API (Rick and Morty API pública con soporte de búsqueda).
 */
export const RICK_MORTY_API_URL = 'https://rickandmortyapi.com/api/character'

export function mapCharacterList(data) {
  return (data?.results || []).map((char) => ({
    id: char.id,
    title: char.name,
    subtitle: `${char.species} · ${char.gender}`,
    badge: char.status,
    image: char.image,
    details: [
      { label: 'Estado', value: char.status },
      { label: 'Especie', value: char.species },
      { label: 'Género', value: char.gender },
      { label: 'Tipo', value: char.type || 'Estándar' },
      { label: 'Origen', value: char.origin?.name || 'Desconocido' },
      { label: 'Ubicación', value: char.location?.name || 'Desconocida' },
      { label: 'Episodios', value: `${char.episode?.length ?? 0} apariciones` },
    ],
  }))
}
