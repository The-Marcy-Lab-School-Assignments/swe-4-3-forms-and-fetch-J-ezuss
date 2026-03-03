export const getRandomPokemon = async () => {
  try {
    const id = Math.floor(Math.random() * 151);
    const response = await fetch(`https://pokeapi.co/api/v2/pokemon/${id}`);

    if (!response.ok) {
      throw Error(`Fetch failed. ${response.status} ${response.statusText}`);
    }

    const data = await response.json();
    console.log('API Response:', data);

    const pokemonObj = {
      name: data.name,
      types: data.types.map((obj) => obj.type.name).join(', '),
      sprite: data.sprites.front_default,
    };

    return { data: pokemonObj, error: null };
  } catch (error) {
    return { data: null, error };
  }
};
