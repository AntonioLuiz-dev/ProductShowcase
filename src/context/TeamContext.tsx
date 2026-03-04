import { createContext, useContext, useState, type ReactNode } from 'react';
import type { PokemonCardData } from '../types/pokemon';

interface TeamContextValue {
  team: PokemonCardData[];
  addToTeam: (pokemon: PokemonCardData) => void;
  removeFromTeam: (id: number) => void;
  isInTeam: (id: number) => boolean;
}

const TeamContext = createContext<TeamContextValue | null>(null);

export function TeamProvider({ children }: { children: ReactNode }) {
  const [team, setTeam] = useState<PokemonCardData[]>([]);

  function addToTeam(pokemon: PokemonCardData) {
    if (team.length >= 6 || team.some(p => p.id === pokemon.id)) return;
    setTeam(prev => [...prev, pokemon]);
  }

  function removeFromTeam(id: number) {
    setTeam(prev => prev.filter(p => p.id !== id));
  }

  function isInTeam(id: number) {
    return team.some(p => p.id === id);
  }

  return (
    <TeamContext.Provider value={{ team, addToTeam, removeFromTeam, isInTeam }}>
      {children}
    </TeamContext.Provider>
  );
}

export function useTeam() {
  const ctx = useContext(TeamContext);
  if (!ctx) throw new Error('useTeam precisa estar dentro de TeamProvider');
  return ctx;
}
