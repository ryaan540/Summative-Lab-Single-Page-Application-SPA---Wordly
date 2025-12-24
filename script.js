 

const form = document.getElementById("search-form");
const input = document.getElementById("search-input");
const results = document.getElementById("results");

// Event Listener for Form Submission
form.addEventListener("submit", function(e) {
  e.preventDefault();
  const word = input.value.trim();

  if (!word) {
    showError("Please enter a word.");
    return;
  }

  fetchWord(word);
});

// Fetch data from Free Dictionary API
async function fetchWord(word) {
  results.innerHTML = "<p>Loading...</p>";

  try {
    const response = await fetch(
      "https://api.dictionaryapi.dev/api/v2/entries/en/" + word
    );

    if (!response.ok) {
      throw new Error("Word not found");
    }

    const data = await response.json();
    displayResult(data[0]);

  } catch (error) {
    showError("Word not found. Please try another.");
  }
}

// Display dictionary data (audio removed)
function displayResult(data) {
  const meanings = data.meanings[0];
  const definition = meanings.definitions[0];

  results.innerHTML = "<div>" +
      "<p class='result-word'>" + data.word + "</p>" +
      "<p class='part-of-speech'>" + meanings.partOfSpeech + "</p>" +
      "<p><strong>Definition:</strong> " + definition.definition + "</p>" +
      "<p><strong>Example:</strong> " + (definition.example || "No example available.") + "</p>" +
      "<div class='synonyms'><strong>Synonyms:</strong> " +
      (definition.synonyms && definition.synonyms.length > 0
        ? definition.synonyms.map(function(s) { return "<span>" + s + "</span>"; }).join("")
        : " None") +
      "</div>" +
    "</div>";
}

// Error Display
function showError(message) {
  results.innerHTML = "<p class='error'>" + message + "</p>";
}
