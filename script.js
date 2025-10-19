const streetSelect = document.getElementById("choose-street");
const bedroomSelect = document.getElementById("choose-bedrooms");
const bathroomSelect = document.getElementById("choose-bathrooms");
const form = document.querySelector("form");
const API_URL = "https://mdn.github.io/shared-assets/misc/houses.json";
const resultCount = document.getElementById("result-count");
const output = document.getElementById("output");

let houses;
let data = [];

async function initializeForm() {
  let data = await fetchHouseData();
  let streets = [];
  let bedrooms = [];
  let bathrooms = [];
  data.forEach((element) => {
    streets.push(element.street);
    bedrooms.push(element.bedrooms);
    bathrooms.push(element.bathrooms);
  });
  streets = [...new Set(streets)].sort();
  bedrooms = [...new Set(bedrooms)].sort();
  bathrooms = [...new Set(bathrooms)].sort();
  streets.forEach((element) => {
    let streetoption = document.createElement("option");
    streetoption.textContent = element;
    streetoption.value = element;
    streetSelect.appendChild(streetoption);
  });
  bedrooms.forEach((element) => {
    let bedroomOption = document.createElement("option");
    bedroomOption.textContent = element;
    bedroomOption.value = element;
    bedroomSelect.appendChild(bedroomOption);
  });
  bathrooms.forEach((element) => {
    let bathroomOption = document.createElement("option");
    bathroomOption.textContent = element;
    bathroomOption.value = element;
    bathroomSelect.appendChild(bathroomOption);
  });
}
initializeForm();
async function renderHouses(e) {
    e.preventDefault();
  output.innerHTML = "";
  const street = streetSelect.value;
  const bedroom = bedroomSelect.value;
  const bathroom = bathroomSelect.value;
  data = await fetchHouseData();
  const mainArray = data.filter((house) => {
    return (
      (!street || house.street === street) &&
      (!bedroom || house.bedrooms == bedroom) &&
      (!bathroom || house.bathrooms == bathroom)
    );
  });
  const houses = mainArray.length;
  resultCount.textContent = `Results returned: ${houses}`;

  dataShow(mainArray);
}

form.addEventListener("submit", renderHouses);

async function fetchHouseData() {
  const response = await fetch(API_URL);
  const data = await response.json();
  return data;
}

function dataShow(mainArray) {
  mainArray.forEach((house) => {
    const article = document.createElement("article");

    const h2 = document.createElement("h2");
    h2.textContent = `${house.house_number} ${house.street}`;
    article.appendChild(h2);

    const ul = document.createElement("ul");

    const liBedrooms = document.createElement("li");
    liBedrooms.textContent = `🛏️ Bedrooms: ${house.bedrooms} `;
    ul.appendChild(liBedrooms);

    const liBathrooms = document.createElement("li");
    liBathrooms.textContent = `🛀 Bathrooms: ${house.bathrooms}`;
    ul.appendChild(liBathrooms);

    let area = Object.values(house.room_sizes).reduce(
      (prev, curr) => prev + curr,
      0
    );

    const liArea = document.createElement("li");
    liArea.textContent = `Room area: ${area} m²`;
    ul.appendChild(liArea);

    const liPrice = document.createElement("li");
    liPrice.textContent = `Price: £${house.price}`;
    ul.appendChild(liPrice);

    article.appendChild(ul);

    output.appendChild(article);

  });
}
