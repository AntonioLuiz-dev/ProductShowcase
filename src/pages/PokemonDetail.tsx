import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { fetchPokemonDetail } from '../api/pokemon';
import type { PokemonDetail } from '../types/pokemon';
import { TypeBadge } from '../components/TypeBadge';
import { useTeam } from '../context/TeamContext';

export function PokemonDetailPage() {
  const { name } = useParams<{ name: string }>();
  const [pokemon, setPokemon] = useState<PokemonDetail | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const { addToTeam, removeFromTeam, isInTeam } = useTeam();

  useEffect(() => {
    if (!name) return;
    setLoading(true);
    setError(null);
    setPokemon(null);

    fetchPokemonDetail(name)
      .then(data => setPokemon(data))
      .catch(() => setError('Pokémon não encontrado.'))
      .finally(() => setLoading(false));
  }, [name]);

  if (loading) {
    return (
      <div className="flex justify-center items-center h-64">
        <div className="w-12 h-12 border-4 border-red-600 border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  if (error || !pokemon) {
    return (
      <div className="text-center py-16">
        <p className="text-red-500 mb-4">{error ?? 'Algo deu errado.'}</p>
        <Link to="/" className="text-blue-500 hover:underline text-sm">
          ← Voltar à lista
        </Link>
      </div>
    );
  }

  const artwork =
    pokemon.sprites.other['official-artwork'].front_default ??
    pokemon.sprites.front_default ??
    '';

  const inTeam = isInTeam(pokemon.id);
  const teamEntry = { id: pokemon.id, name: pokemon.name, imageUrl: artwork };

  return (
    <main className="max-w-lg mx-auto px-4 py-10">
      <Link
        to="/"
        className="text-sm text-red-600 hover:underline mb-6 inline-block no-underline"
      >
        ← Voltar à lista
      </Link>

      <div className="bg-white rounded-3xl shadow-lg overflow-hidden">
        <div className="bg-gray-100 flex justify-center py-10">
          <img
            src={artwork}
            alt={pokemon.name}
            className="w-52 h-52 object-contain drop-shadow-lg"
          />
        </div>

        <div className="p-6">
          <div className="flex items-baseline gap-3 mb-3">
            <span className="text-gray-400 text-sm">
              #{String(pokemon.id).padStart(3, '0')}
            </span>
            <h1 className="text-2xl font-bold capitalize text-gray-800">
              {pokemon.name}
            </h1>
          </div>

          <div className="flex gap-2 mb-6">
            {pokemon.types.map(t => (
              <TypeBadge key={t.slot} type={t.type.name} />
            ))}
          </div>

          <div className="grid grid-cols-2 gap-4 mb-6">
            <div className="bg-gray-50 rounded-xl p-4 text-center">
              <p className="text-xs text-gray-500 mb-1">Altura</p>
              <p className="font-semibold text-gray-800">
                {(pokemon.height / 10).toFixed(1)} m
              </p>
            </div>
            <div className="bg-gray-50 rounded-xl p-4 text-center">
              <p className="text-xs text-gray-500 mb-1">Peso</p>
              <p className="font-semibold text-gray-800">
                {(pokemon.weight / 10).toFixed(1)} kg
              </p>
            </div>
          </div>

          <div className="mb-6">
            <h2 className="text-sm font-semibold text-gray-600 mb-3">
              Stats base
            </h2>
            <div className="space-y-2">
              {pokemon.stats.map(s => (
                <div key={s.stat.name} className="flex items-center gap-3">
                  <span className="text-xs text-gray-500 w-28 capitalize">
                    {s.stat.name.replace(/-/g, ' ')}
                  </span>
                  <div className="flex-1 bg-gray-200 rounded-full h-2">
                    <div
                      className="h-2 rounded-full bg-red-500 transition-all"
                      style={{
                        width: `${Math.min(100, (s.base_stat / 255) * 100)}%`,
                      }}
                    />
                  </div>
                  <span className="text-xs text-gray-700 w-8 text-right">
                    {s.base_stat}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <button
            onClick={() =>
              inTeam ? removeFromTeam(pokemon.id) : addToTeam(teamEntry)
            }
            className={`w-full py-3 rounded-xl font-semibold transition-colors cursor-pointer ${
              inTeam
                ? 'bg-red-100 text-red-600 hover:bg-red-200'
                : 'bg-red-600 text-white hover:bg-red-700'
            }`}
          >
            {inTeam ? '− Remover do time' : '+ Adicionar ao time'}
          </button>
        </div>
      </div>
    </main>
  );
}
