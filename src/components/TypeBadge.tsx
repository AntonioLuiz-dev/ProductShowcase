const TYPE_COLORS: Record<string, string> = {
  normal: '#A8A878',
  fire: '#F08030',
  water: '#6890F0',
  electric: '#F8D030',
  grass: '#78C850',
  ice: '#98D8D8',
  fighting: '#C03028',
  poison: '#A040A0',
  ground: '#E0C068',
  flying: '#A890F0',
  psychic: '#F85888',
  bug: '#A8B820',
  rock: '#B8A038',
  ghost: '#705898',
  dragon: '#7038F8',
  dark: '#705848',
  steel: '#B8B8D0',
  fairy: '#EE99AC',
};

interface Props {
  type: string;
}

export function TypeBadge({ type }: Props) {
  const color = TYPE_COLORS[type] ?? '#A8A878';
  return (
    <span
      className="px-3 py-1 rounded-full text-xs font-semibold text-white uppercase tracking-wide"
      style={{ backgroundColor: color }}
    >
      {type}
    </span>
  );
}
