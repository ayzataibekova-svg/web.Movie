// OMDb API with demo key (for teaching)
// Example: https://www.omdbapi.com/?apikey=4a3b711b&s=inception
const API_KEY = "4a3b711b";
const API_URL = "https://www.omdbapi.com/";

const searchInput = document.getElementById("search-input");
const searchBtn = document.getElementById("search-btn");
const resultsDiv = document.getElementById("results");
const statusEl = document.getElementById("status");
const errorEl = document.getElementById("error");

function showError(message) {
  errorEl.textContent = message;
}

function clearError() {
  errorEl.textContent = "";
}

function setStatus(text) {
  statusEl.textContent = text;
}

// отрисовка карточек фильмов
function renderMovies(movies) {
  resultsDiv.innerHTML = "";

  if (!movies || movies.length === 0) {
    setStatus("No movies found.");
    return;
  }

  setStatus("Found: " + movies.length + " movie(s).");

  movies.forEach((movie) => {
    const card = document.createElement("div");
    card.className = "movie-card";

    const img = document.createElement("img");
    if (movie.Poster && movie.Poster !== "N/A") {
      img.src = movie.Poster;
    } else {
      img.src = "https://via.placeholder.com/300x450?text=No+Image";
    }
    img.alt = movie.Title;

    const title = document.createElement("div");
    title.className = "movie-title";
    title.textContent = movie.Title;

    const year = document.createElement("div");
    year.className = "movie-year";
    year.textContent = movie.Year;

    card.appendChild(img);
    card.appendChild(title);
    card.appendChild(year);

    resultsDiv.appendChild(card);
  });
}

// запрос к API по названию
async function searchMovies(query) {
  clearError();
  setStatus("Searching...");
  resultsDiv.innerHTML = "";

  try {
    const url =
      API_URL +
      "?apikey=" +
      API_KEY +
      "&s=" +
      encodeURIComponent(query) +
      "&type=movie";

    const res = await fetch(url);

    if (!res.ok) {
      throw new Error("Network error: " + res.status);
    }

    const data = await res.json();

    if (data.Response === "False") {
      // API вернул ошибку (например "Movie not found!")
      showError(data.Error || "No movies found.");
      setStatus("");
      resultsDiv.innerHTML = "";
      return;
    }

    renderMovies(data.Search);
  } catch (err) {
    console.error(err);
    showError("Failed to load movies. Please try again later.");
    setStatus("");
  }
}

// обработчики
searchBtn.addEventListener("click", () => {
  const query = searchInput.value.trim();
  if (!query) {
    showError("Please enter a movie title.");
    return;
  }
  searchMovies(query);
});

searchInput.addEventListener("keydown", (e) => {
  if (e.key === "Enter") {
    searchBtn.click();
  }
});

// начальный поиск, чтобы что-то сразу показать
searchMovies("Inception");
