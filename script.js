const fetchButton = document.getElementById('fetchButton'); 
const characterContainer = document.querySelector('#characterContainer'); 
const nextBtn = document.getElementById('nextBtn');
const prevBtn = document.getElementById('prevBtn');

let infoSection;

const baseUrl = 'https://rickandmortyapi.com/api/character';
const initialFetch = async () => 
{
    const response = await fetch(baseUrl);
    if (!response.ok) {
        throw new Error('Istek basarisiz oldu: ' + response.status);
    }
    const data = await response.json();
    return data;
}

const fetchNextPage = async () => 
{
    if (!infoSection || !infoSection.next) {
        alert('Sonraki Sayfa Yok');
        return;
    }
    const response = await fetch(infoSection.next);
    if (!response.ok) {
        throw new Error('Istek basarisiz oldu: ' + response.status);
    }
    const data = await response.json();
    infoSection = data.info;
    return data;
}

const fetchPrevPage = async () => 
{
    if (!infoSection || !infoSection.prev) {
        alert('Onceki Sayfa Yok');
        return;
    }
    const response = await fetch(infoSection.prev);
    if (!response.ok) {
        throw new Error('Istek basarisiz oldu: ' + response.status);
    }
    const data = await response.json();
    infoSection = data.info;
    return data;
}

const renderCards = (data, container) => {
      container.innerHTML = "";
      data.results.forEach(character => {
        const card = document.createElement("div");
        card.className = "card m-2";
        card.style.width = "18rem";
        card.style.cursor = "pointer";

        card.innerHTML = `
          <img src="${character.image}" class="card-img-top">
          <h5 class="card-title">${character.name}</h5>
          <p class="card-text">Status: ${character.status}</p>
        `;

        card.addEventListener("click", () => {
          document.getElementById("modalTitle").innerText = character.name;
          document.getElementById("modalImage").src = character.image;
          document.getElementById("modalStatus").innerText = "Status: " + character.status;
          document.getElementById("modalSpecies").innerText = "Species: " + character.species;
          document.getElementById("modalGender").innerText = "Gender: " + character.gender;
          document.getElementById("modalOrigin").innerText = "Origin: " + character.origin.name;
          document.getElementById("modalLocation").innerText = "Location: " + character.location.name;
          document.getElementById("modalEpisodes").innerText = "Episode count: " + character.episode.length;
          if(character.status === "Alive") {
            document.getElementById("modalStatus").style.color = "darkgreen";
          }
          else if(character.status === "Dead") {
            document.getElementById("modalStatus").style.color = "darkred";
          }
          else {
            document.getElementById("modalStatus").style.color = "goldenrod";
          }
          const modal = new bootstrap.Modal(document.getElementById("characterModal"));
          modal.show();
        });
        container.appendChild(card);
      }); 
    };

fetchButton.addEventListener('click', async () => 
{
    characterContainer.innerHTML = 'Loading characters...';
    try {
        const data = await initialFetch();
        infoSection = data.info; 
        renderCards(data, characterContainer);
    } catch (error) {
        characterContainer.innerHTML = 'Error loading characters: ' + error.message;
    }
});

nextBtn.addEventListener('click', async () => 
{
    characterContainer.innerHTML = 'Loading characters...';
    try {
        const data = await fetchNextPage();
        renderCards(data, characterContainer);
    } catch (error) {
        characterContainer.innerHTML = 'Error loading characters: ' + error.message;
    }
})

prevBtn.addEventListener('click', async () => 
{
    characterContainer.innerHTML = 'Loading characters...';
    try {
        const data = await fetchPrevPage();
        renderCards(data, characterContainer);
    } catch (error) {
        characterContainer.innerHTML = 'Error loading characters: ' + error.message;
    }
})


// farkli bir yontemle yazilmis async function
// async function initalFetch() {
//     const response = await fetch('https://rickandmortyapi.com/api/character');
//     if (!response.ok) {
//         throw new Error('Istek basarisiz oldu: ' + response.status);
//     }
//     const data = await response.json();
//     return data;
// }