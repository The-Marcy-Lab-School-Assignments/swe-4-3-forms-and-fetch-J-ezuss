import { getRandomPokemon } from './fetch-helper.js';
import { renderPokemon, renderError, renderSuccess } from './dom-helper.js';

const button = document.querySelector('#discover-button');
const getAndRenderPokemon = async () => {
  const { data, error } = await getRandomPokemon();

  if (error) {
    renderError(error.message);
    renderSuccess('');
  } else {
    renderPokemon(data);
    renderSuccess(`${data.name} was discovered!`);
    renderError('');
  }
};

getAndRenderPokemon();

button.addEventListener('click', getAndRenderPokemon);
