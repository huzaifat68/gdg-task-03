interface Country {
  name: string;
  capital?: string;
  region: string;
  population: number;
  flags: {
    png: string;
  };
}

const searchForm = document.getElementById("searchForm") as HTMLFormElement;
const countryInput = document.getElementById("countryInput") as HTMLInputElement;
const searchBtn = document.getElementById("searchBtn") as HTMLButtonElement;
const statusMsg = document.getElementById("statusMsg") as HTMLParagraphElement;
const resultCard = document.getElementById("resultCard") as HTMLDivElement;

async function searchCountry(event: Event) {
  event.preventDefault();

  let countryName = countryInput.value.trim();

  if (countryName === "") {
    return;
  }

  statusMsg.textContent = "Loading...";
  statusMsg.className = "";
  resultCard.classList.add("hidden");
  searchBtn.disabled = true;

  try {
    let url = "https://countries.dev/name/" + encodeURIComponent(countryName);
    let response = await fetch(url);

    if (response.status === 404) {
      throw new Error("Country not found. Please check the spelling.");
    }

    if (response.ok === false) {
      throw new Error("Something went wrong. Status: " + response.status);
    }

    let data: Country[] = await response.json();
    let country = data[0];

    if (!country) {
      throw new Error("Country not found.");
    }

    let capitalName = country.capital || "No capital";

    resultCard.innerHTML =
      '<img src="' + country.flags.png + '" alt="Flag">' +
      "<h2>" + country.name + "</h2>" +
      "<p><strong>Capital:</strong> " + capitalName + "</p>" +
      "<p><strong>Region:</strong> " + country.region + "</p>" +
      "<p><strong>Population:</strong> " + country.population.toLocaleString() + "</p>";

    statusMsg.textContent = "";
    resultCard.classList.remove("hidden");
  } catch (error) {
    statusMsg.className = "error";
    if (error instanceof Error) {
      statusMsg.textContent = error.message;
    } else {
      statusMsg.textContent = "Failed to fetch country data.";
    }
  } finally {
    searchBtn.disabled = false;
  }
}

searchForm.addEventListener("submit", searchCountry);
