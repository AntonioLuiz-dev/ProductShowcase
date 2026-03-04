import { Link } from 'react-router-dom';
import type { PokemonCardData } from '../types/pokemon';
import { useTeam } from '../context/TeamContext';

interface Props {
  pokemon: PokemonCardData;
}

export function PokemonCard({ pokemon }: Props) {
  const { addToTeam, removeFromTeam, isInTeam } = useTeam();
  const inTeam = isInTeam(pokemon.id);

  return (
    <div className="bg-white rounded-2xl shadow-sm overflow-hidden flex flex-col hover:shadow-lg hover:-translate-y-1 transition-all duration-200">
      <Link
        to={`/pokemon/${pokemon.name}`}
        className="flex-1 flex flex-col items-center p-4 no-underline"
      >
        <img
          src={pokemon.imageUrl}
          alt={pokemon.name}
          className="w-24 h-24 object-contain"
          loading="lazy"
        />
        <span className="text-xs text-gray-400 mt-1">
          #{String(pokemon.id).padStart(3, '0')}
        </span>
        <span className="font-semibold text-gray-800 capitalize text-sm mt-0.5">
          {pokemon.name}
        </span>
      </Link>

      <div className="px-3 pb-3">
        <button
          onClick={() =>
            inTeam ? removeFromTeam(pokemon.id) : addToTeam(pokemon)
          }
          className={`w-full text-xs py-1.5 rounded-lg font-medium transition-colors cursor-pointer ${
            inTeam
              ? 'bg-red-100 text-red-600 hover:bg-red-200'
              : 'bg-blue-50 text-blue-600 hover:bg-blue-100'
          }`}
        >
          {inTeam ? '− Remover' : '+ Time'}
        </button>
      </div>
    </div>
  );
}
