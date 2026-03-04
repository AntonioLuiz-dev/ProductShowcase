import axios from 'axios';
import type { PokemonListResponse, PokemonDetail } from '../types/pokemon';

const api = axios.create({
  baseURL: 'https://pokeapi.co/api/v2',
});

// Cache simples em memória — evita chamadas repetidas para o mesmo Pokémon
const cache = new Map<string, PokemonDetail>();

export function extractIdFromUrl(url: string): number {
  const parts = url.replace(/\/$/, '').split('/');
  return Number(parts[parts.length - 1]);
}

export function getOfficialArtworkUrl(id: number): string {
  return `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/${id}.png`;
}

export async function fetchPokemonList(limit = 151): Promise<PokemonListResponse> {
  const { data } = await api.get<PokemonListResponse>('/pokemon', {
    params: { limit, offset: 0 },
  });
  return data;
}

export async function fetchPokemonDetail(nameOrId: string | number): Promise<PokemonDetail> {
  const key = String(nameOrId);

  if (cache.has(key)) {
    return cache.get(key)!;
  }

  const { data } = await api.get<PokemonDetail>(`/pokemon/${key}`);

  // Guarda pelo nome e pelo id para evitar chamadas duplicadas
  cache.set(key, data);
  cache.set(String(data.id), data);

  return data;
}

export function clearCache(): void {
  cache.clear();
}
