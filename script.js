const API_URL =
  "https://api.themoviedb.org/3/movie/popular?api_key=c1db535b31ec851ed3ce37a4e4e3d8b3&page=1";

const IMG_PATH = "https://image.tmdb.org/t/p/w500";

const SEARCH_API =
  "https://api.themoviedb.org/3/search/movie?api_key=c1db535b31ec851ed3ce37a4e4e3d8b3&query=";

const main = document.getElementById("main");
const form = document.getElementById("form");
const search = document.getElementById("search");

// Load popular movies initially
getMovies(API_URL);

async function getMovies(url) {
  try {
    const res = await fetch(url);

    if (!res.ok) {
      throw new Error("Unable to fetch movies.");
    }

    const data = await res.json();

    showMovies(data.results || []);
  } catch (error) {
    console.error("Error loading movies:", error);
    main.innerHTML =
      "<p class='movie-description'>Unable to load movies. Please try again.</p>";
  }
}

// Display movies
function showMovies(movies) {
  main.innerHTML = "";

  movies.forEach((movie) => {
    const { title, poster_path, vote_average, overview } = movie;

    const movieEl = document.createElement("div");
    movieEl.classList.add("movie");

    const rating = Number(vote_average) || 0;
    const movieTitle = title || "Untitled";
    const description = overview || "No overview available.";
    const poster = poster_path ? IMG_PATH + poster_path : "";

    movieEl.innerHTML = `
            <img src="${poster}" alt="${movieTitle}">
            <div class="movie-info">
                <h3></h3>
                <span class="${getClassByRate(rating)}">${rating.toFixed(1)}</span>
            </div>
            <div class="overview">
                <h3>Overview</h3>
                <p class="movie-description"></p>
            </div>
        `;

    // Insert API text safely
    movieEl.querySelector(".movie-info h3").textContent = movieTitle;
    movieEl.querySelector(".overview h3").textContent = "Overview";
    movieEl.querySelector(".movie-description").textContent = description;

    main.appendChild(movieEl);
  });
}

// Determine rating color
function getClassByRate(vote) {
  if (vote >= 8) {
    return "green";
  } else if (vote >= 5) {
    return "orange";
  } else {
    return "red";
  }
}

// Search movies
form.addEventListener("submit", (e) => {
  e.preventDefault();

  const searchTerm = search.value.trim();

  if (searchTerm) {
    getMovies(SEARCH_API + encodeURIComponent(searchTerm));
    search.value = "";
  } else {
    getMovies(API_URL);
  }
});

// Mobile overview interaction
document.addEventListener("click", (event) => {
  if (!window.matchMedia("(max-width: 600px)").matches) {
    return;
  }

  const clickedMovie = event.target.closest(".movie");
  const activeMovies = document.querySelectorAll(".movie.active");

  activeMovies.forEach((movie) => {
    if (movie !== clickedMovie) {
      movie.classList.remove("active");
    }
  });

  if (clickedMovie) {
    clickedMovie.classList.toggle("active");
  }
});
