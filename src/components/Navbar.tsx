import { Link } from 'react-router-dom';
import { useTeam } from '../context/TeamContext';

export function Navbar() {
  const { team, removeFromTeam } = useTeam();

  return (
    <header className="bg-red-600 shadow-md sticky top-0 z-50">
      <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between gap-4">
        <Link to="/" className="text-white text-xl font-bold tracking-tight no-underline">
          Pokédex
        </Link>

        <div className="flex items-center gap-3">
          <span className="text-white/80 text-xs font-medium hidden sm:block">
            Meu Time ({team.length}/6)
          </span>
          <div className="flex gap-1">
            {team.map(p => (
              <button
                key={p.id}
                onClick={() => removeFromTeam(p.id)}
                title={`Remover ${p.name}`}
                className="w-8 h-8 rounded-full bg-white/20 hover:bg-white/40 overflow-hidden transition-colors border border-white/30 cursor-pointer p-0"
              >
                <img
                  src={p.imageUrl}
                  alt={p.name}
                  className="w-full h-full object-contain"
                />
              </button>
            ))}
            {Array.from({ length: 6 - team.length }).map((_, i) => (
              <div
                key={i}
                className="w-8 h-8 rounded-full bg-white/10 border border-white/30"
              />
            ))}
          </div>
        </div>
      </div>
    </header>
  );
}
