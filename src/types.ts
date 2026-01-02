export interface PokemonType { type: { name: string; } }

export interface PokemonCardData {
  id: number;
  name: string;
  types: PokemonType[];
  sprite: string;
}

export interface EvolutionStep {
  name: string;
  id: string;
  image: string;
}

export interface PokemonDetails extends PokemonCardData {
  height: number;
  weight: number;
  stats: { base_stat: number; stat: { name: string } }[];
  sprites: { other: { 'official-artwork': { front_default: string } } };
  evolutions: EvolutionStep[];
}