import type { PokemonCardData } from '../types';
import { typeColors } from '../constants';
import '../App.css';

interface Props {
  pokemon: PokemonCardData;
  onClick: (id: number) => void;
}

export const PokemonCard = ({ pokemon, onClick }: Props) => {
  const mainType = pokemon.types[0].type.name;
  const color = typeColors[mainType] || '#777';

  return (
    <div 
      className="card"
      onClick={() => onClick(pokemon.id)}
      style={{ '--type-color': color } as React.CSSProperties}
    >
      <img src={pokemon.sprite} alt={pokemon.name} width={140} height={140} />
      <p style={{ color: color }}>#{pokemon.id}</p>
      <h3>{pokemon.name}</h3>
      <div className="card-types">
        {pokemon.types.map(t => (
          <span key={t.type.name} className="mini-type" style={{ backgroundColor: typeColors[t.type.name] }}>
            {t.type.name}
          </span>
        ))}
      </div>
    </div>
  );
};