// Get HTML elements
let quoteText = document.getElementById("quoteText");
let authorText = document.getElementById("authorText");
let errorText = document.getElementById("errorText");
let generateBtn = document.getElementById("generateBtn");

// Function to fetch a random quote
async function getQuote() {
  // Show loading message and disable button
  quoteText.textContent = "Loading...";
  authorText.textContent = "";
  errorText.textContent = "";
  generateBtn.disabled = true;

  try {
    let response = await fetch("https://dummyjson.com/quotes/random");

    // Check if the response worked
    if (response.ok === false) {
      throw new Error("Could not load quote. Status: " + response.status);
    }

    let data = await response.json();

    // Show quote and author on the page
    quoteText.textContent = '"' + data.quote + '"';
    authorText.textContent = "- " + data.author;
  } catch (error) {
    quoteText.textContent = "";
    errorText.textContent = "Error: " + error.message;
  } finally {
    // Enable the button again
    generateBtn.disabled = false;
  }
}

// Run getQuote when button is clicked
generateBtn.addEventListener("click", getQuote);
