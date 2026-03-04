import { useState, useEffect } from 'react';
import {
  fetchPokemonList,
  extractIdFromUrl,
  getOfficialArtworkUrl,
  clearCache,
} from '../api/pokemon';
import type { PokemonCardData } from '../types/pokemon';
import { PokemonCard } from '../components/PokemonCard';

export function Home() {
  const [allPokemon, setAllPokemon] = useState<PokemonCardData[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [filter, setFilter] = useState('');

  async function load(refresh = false) {
    setLoading(true);
    setError(null);

    if (refresh) clearCache();

    try {
      const data = await fetchPokemonList(151);
      const cards: PokemonCardData[] = data.results.map(p => {
        const id = extractIdFromUrl(p.url);
        return { id, name: p.name, imageUrl: getOfficialArtworkUrl(id) };
      });
      setAllPokemon(cards);
    } catch {
      setError('Não foi possível carregar a lista. Verifique sua conexão e tente novamente.');
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    load();
  }, []);

  const filtered = allPokemon.filter(p =>
    p.name.includes(filter.toLowerCase().trim())
  );

  return (
    <main className="max-w-6xl mx-auto px-4 py-8">
      <div className="flex flex-col sm:flex-row gap-3 mb-8">
        <input
          type="text"
          placeholder="Buscar por nome..."
          value={filter}
          onChange={e => setFilter(e.target.value)}
          className="flex-1 border border-gray-300 rounded-xl px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-red-400 bg-white"
        />
        <button
          onClick={() => load(true)}
          disabled={loading}
          className="bg-red-600 text-white px-5 py-2 rounded-xl text-sm font-medium hover:bg-red-700 disabled:opacity-50 transition-colors cursor-pointer"
        >
          Atualizar
        </button>
      </div>

      {loading && (
        <div className="flex flex-col items-center justify-center h-64 gap-4">
          <div className="w-12 h-12 border-4 border-red-600 border-t-transparent rounded-full animate-spin" />
          <p className="text-gray-400 text-sm">Carregando Pokémon...</p>
        </div>
      )}

      {error && !loading && (
        <div className="text-center py-16">
          <p className="text-red-500 mb-4">{error}</p>
          <button
            onClick={() => load()}
            className="text-sm text-blue-500 hover:underline cursor-pointer"
          >
            Tentar novamente
          </button>
        </div>
      )}

      {!loading && !error && (
        <>
          <p className="text-sm text-gray-400 mb-5">
            {filtered.length} Pokémon encontrado{filtered.length !== 1 ? 's' : ''}
          </p>
          {filtered.length === 0 ? (
            <p className="text-center text-gray-400 py-16">
              Nenhum Pokémon com o nome "{filter}".
            </p>
          ) : (
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
              {filtered.map(p => (
                <PokemonCard key={p.id} pokemon={p} />
              ))}
            </div>
          )}
        </>
      )}
    </main>
  );
}
