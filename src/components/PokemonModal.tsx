import { useEffect } from 'react';
import type { PokemonDetails } from '../types';
import { typeColors } from '../constants';
import '../App.css';

interface Props {
  pokemon: PokemonDetails;
  onClose: () => void;
  onEvolutionClick: (id: number) => void;
}

export const PokemonModal = ({ pokemon, onClose, onEvolutionClick }: Props) => {
  
  // Lógica de fechar com ESC
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onClose]);

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <button className="close-button" onClick={onClose}>&times;</button>
        
        <h2 style={{ color: typeColors[pokemon.types[0].type.name] }}>
            {pokemon.name.toUpperCase()}
        </h2>
        
        <img 
          src={pokemon.sprites.other['official-artwork'].front_default} 
          alt={pokemon.name}
          className="modal-image" width={200} height={200}
        />
        
        <div className="modal-types">
          {pokemon.types.map(t => (
            <span key={t.type.name} className={`type-badge ${t.type.name}`} style={{ backgroundColor: typeColors[t.type.name] }}>
              {t.type.name}
            </span>
          ))}
        </div>

        <div className="modal-stats">
          {pokemon.stats.map(s => (
            <div key={s.stat.name} className="stat-row">
              <span className="stat-name">{s.stat.name}:</span>
              <div className="stat-bar-container">
                  <div className="stat-bar-fill" style={{ width: `${Math.min(s.base_stat, 100)}%`, backgroundColor: typeColors[pokemon.types[0].type.name] }}></div>
              </div>
              <span className="stat-value">{s.base_stat}</span>
            </div>
          ))}
        </div>

        <div className="evolution-section">
            <h3>Evoluções</h3>
            <div className="evolution-chain">
                {pokemon.evolutions.map((evo, index) => (
                    <div key={evo.id} className="evo-step" onClick={() => onEvolutionClick(parseInt(evo.id))} title={`Ver detalhes de ${evo.name}`}>
                        <div className="evo-image-container"><img src={evo.image} alt={evo.name} width={50} height={50} /></div>
                        <p>{evo.name}</p>
                        {index < pokemon.evolutions.length - 1 && <span className="evo-arrow">➜</span>}
                    </div>
                ))}
            </div>
        </div>
      </div>
    </div>
  );
};