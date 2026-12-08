const response = await fetch("https://pokeapi.co/api/v2/pokemon/305");
const data = await response.json();

document.getElementById("results").innerHTML = `
  <h2>${data.name}</h2>
  <img src="${data.sprites.front_default}" alt="${data.name}">
`;