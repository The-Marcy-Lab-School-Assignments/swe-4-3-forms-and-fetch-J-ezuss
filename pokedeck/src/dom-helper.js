const error = document.querySelector('#error');
const success = document.querySelector('#success');
const discoveredList = document.querySelector('#discovered-list');

export const renderPokemon = (pokemonObj) => {
  const li = document.createElement('li');
  const name = document.createElement('p');
  const type = document.createElement('p');
  const img = document.createElement('img');
  name.textContent = pokemonObj.name;
  type.textConent = pokemonObj.types;
  img.src = pokemonObj.sprite;
  img.alt = pokemonObj.name;

  li.append(img, name, type);
  discoveredList.append(li);
};

export const renderError = (msg) => {
  error.textContent = msg;
};

export const renderSuccess = (msg) => {
  success.textConent = msg;
};
