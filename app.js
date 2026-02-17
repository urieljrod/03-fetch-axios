const fetchBtn = document.getElementById('fetch-btn');
const axiosBtn = document.getElementById('axios-btn');
const dataContainer = document.getElementById('data-container');

const API_URL = 'https://rickandmortyapi.com/api/character';

fetchBtn.addEventListener('click', () => {

  dataContainer.innerHTML = 'Cargando personajes...';

  fetch(API_URL)
    .then(response => {
      if (!response.ok) {
        throw new Error('Error en la solicitud');
      }
      return response.json();
    })
    .then(data => {
      renderCharacters(data.results);
    })
    .catch(error => {
      console.error('Error:', error);
      dataContainer.textContent = 'Hubo un error al obtener los datos.';
    });
});

axiosBtn.addEventListener('click', () => {

  dataContainer.innerHTML = 'Cargando personajes...';

  axios.get(API_URL)
    .then(response => {
      const data = response.data;
      renderCharacters(data.results);
    })
    .catch(error => {
      console.error('Error:', error);
      dataContainer.textContent = 'Hubo un error al obtener los datos.';
    });
});

function renderCharacters(characters) {

  dataContainer.innerHTML = '';

  characters.forEach(character => {

    const characterElement = document.createElement('div');
    characterElement.classList.add('card');

    characterElement.innerHTML = `
      <h3>${character.name}</h3>
      <img src="${character.image}" alt="${character.name}">
      <p><strong>Estado:</strong> ${character.status}</p>
      <p><strong>Especie:</strong> ${character.species}</p>
    `;

    dataContainer.appendChild(characterElement);
  });
}
