import { useState, useEffect, useRef, useMemo, useTransition } from 'react';
import './App.css';

// Importamos typeColors para saber quais botões criar
import { typeColors } from './constants';
import type { PokemonCardData, PokemonDetails, EvolutionStep } from './types';
import { PokemonCard } from './components/PokemonCard';
import { SkeletonCard } from './components/SkeletonCard';
import { PokemonModal } from './components/PokemonModal';

function App() {
  const [pokemons, setPokemons] = useState<PokemonCardData[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedType, setSelectedType] = useState<string | null>(null);
  const [isPending, startTransition] = useTransition();
  const [selectedPokemon, setSelectedPokemon] = useState<PokemonDetails | null>(null);
  const [nextUrl, setNextUrl] = useState<string | null>('https://pokeapi.co/api/v2/pokemon?limit=250');
  const [loading, setLoading] = useState(false);
  const isFetching = useRef(false);
  const infiniteScrollRef = useRef<HTMLDivElement | null>(null);
  const allTypes = Object.keys(typeColors);

  const loadMorePokemons = async () => {
    if (isFetching.current) return;
    isFetching.current = true;
    setLoading(true);

    try {
      const response = await fetch(nextUrl!);
      const data = await response.json();
      const promises = data.results.map(async (pokemon: { url: string }) => {
        const res = await fetch(pokemon.url);
        return res.json();
      });
      const results = await Promise.all(promises);

      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      const formattedPokemons: PokemonCardData[] = results.map((p: any) => ({
        id: p.id,
        name: p.name,
        types: p.types,
        sprite: p.sprites.front_default 
      }));

      setPokemons(prev => {
        const existingIds = new Set(prev.map(p => p.id));
        const uniqueNewPokemons = formattedPokemons.filter(p => !existingIds.has(p.id));
        return [...prev, ...uniqueNewPokemons];
      });
      setNextUrl(data.next);
    } catch (error) {
      console.error("Erro:", error);
    } finally {
      isFetching.current = false;
      setLoading(false);
    }
  };

  useEffect(() => {
    if (pokemons.length === 0) loadMorePokemons();
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    if (loading || !nextUrl) return;
    const observer = new IntersectionObserver((entries) => {
      if (entries[0].isIntersecting) {
        loadMorePokemons();
      }
    }, { rootMargin: '100px' });

    if (infiniteScrollRef.current) {
      observer.observe(infiniteScrollRef.current);
    }
    return () => observer.disconnect();
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [loading, nextUrl, pokemons]);

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const getEvolutionsRecursively = (chain: any, result: EvolutionStep[] = []) => {
    const speciesUrlParts = chain.species.url.split('/');
    const speciesId = speciesUrlParts[speciesUrlParts.length - 2];
    const image = `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${speciesId}.png`;
    result.push({ name: chain.species.name, id: speciesId, image: image });
    if (chain.evolves_to.length > 0) {
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      chain.evolves_to.forEach((nextLink: any) => getEvolutionsRecursively(nextLink, result));
    }
    return result;
  };

  const handleCardClick = async (id: number) => {
    try {
      const response = await fetch(`https://pokeapi.co/api/v2/pokemon/${id}`);
      const pokemonData = await response.json();
      const speciesResponse = await fetch(pokemonData.species.url);
      const speciesData = await speciesResponse.json();
      const evolutionResponse = await fetch(speciesData.evolution_chain.url);
      const evolutionData = await evolutionResponse.json();
      const evolutionList = getEvolutionsRecursively(evolutionData.chain);

      setSelectedPokemon({
        ...pokemonData,
        id: pokemonData.id,
        name: pokemonData.name,
        types: pokemonData.types,
        sprite: pokemonData.sprites.other['official-artwork'].front_default,
        evolutions: evolutionList
      });
    } catch (error) {
      console.error("Erro ao abrir detalhes", error);
    }
  };

  // --- OTIMIZAÇÃO DE PERFORMANCE (INP) ---
  const filteredPokemons = useMemo(() => {
    return pokemons.filter(pokemon => {
      const matchesSearch = pokemon.name.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesType = selectedType 
        ? pokemon.types.some(t => t.type.name === selectedType) 
        : true;
      return matchesSearch && matchesType;
    });
  }, [pokemons, searchTerm, selectedType]);

  const handleTypeClick = (type: string) => {
    startTransition(() => {
      setSelectedType(prev => prev === type ? null : type);
    });
  };

  return (
    <div className="container">
      <h1 className="title">Pokedex React ⚡</h1>

      <div className="search-container">
        <input 
          type="text" 
          placeholder="Buscar Pokémon..." 
          className="search-input"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
      </div>

      <div className="types-bar">
        <button 
          className={`type-button ${selectedType === null ? 'active' : ''}`}
          onClick={() => handleTypeClick('')} 
        >
          Todos
        </button>

        {allTypes.map(type => (
          <button
            key={type}
            className={`type-button ${selectedType === type ? 'active' : ''}`}
            onClick={() => handleTypeClick(type)}
            style={{ 
              backgroundColor: selectedType === type ? typeColors[type] : 'transparent',
              borderColor: typeColors[type],
              color: selectedType === type ? 'white' : typeColors[type],
              opacity: isPending && selectedType !== type ? 0.7 : 1
            }}
          >
            {type}
          </button>
        ))}
      </div>
      
      <div className="pokemon-grid">
        {pokemons.length === 0 ? (
           Array.from({ length: 20 }).map((_, index) => <SkeletonCard key={index} />)
        ) : (
          filteredPokemons.map((pokemon) => (
            <PokemonCard 
              key={pokemon.id} 
              pokemon={pokemon} 
              onClick={handleCardClick} 
            />
          ))
        )}
      </div>

      <div className="pagination-container">
        {loading && <div className="loader"></div>}
        
        {!loading && nextUrl && searchTerm === '' && selectedType === null && (
          <div 
            ref={infiniteScrollRef} 
            style={{ height: '20px', width: '100%', background: 'transparent' }} 
          />
        )}

        {filteredPokemons.length === 0 && pokemons.length > 0 && (
          <div style={{ gridColumn: '1 / -1', textAlign: 'center', marginTop: '40px' }}>
            <p style={{ color: '#888', fontSize: '1.2rem' }}>
               Nenhum Pokémon do tipo <strong>{selectedType?.toUpperCase()}</strong> foi encontrado por enquanto.
            </p>
            <br />
            <button className="load-more-btn" onClick={() => loadMorePokemons()}>
              Procurar mais Pokémons...
            </button>
          </div>
        )}
      </div>

      {selectedPokemon && (
        <PokemonModal 
          pokemon={selectedPokemon} 
          onClose={() => setSelectedPokemon(null)}
          onEvolutionClick={handleCardClick}
        />
      )}
    </div>
  );
}

export default App;