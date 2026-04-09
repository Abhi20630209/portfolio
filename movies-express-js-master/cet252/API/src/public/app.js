const state = {
  mode: "all",
};

const moviesGrid = document.getElementById("moviesGrid");
const statusEl = document.getElementById("status");
const countEl = document.getElementById("count");
const refreshBtn = document.getElementById("refreshBtn");
const loadLikedBtn = document.getElementById("loadLikedBtn");
const createForm = document.getElementById("createForm");
const updateForm = document.getElementById("updateForm");

function setStatus(message, isError = false) {
  statusEl.textContent = message;
  statusEl.className = isError ? "status error" : "status";
}

function moviePayloadFromForm(formData, includeLiked) {
  const payload = {
    title: formData.get("title").trim(),
    year: Number(formData.get("year")),
    genre: formData.get("genre").trim(),
    director: formData.get("director").trim(),
    description: formData.get("description").trim(),
    posterUrl: formData.get("posterUrl").trim() || undefined,
  };

  if (includeLiked) {
    payload.liked = formData.get("liked") === "on";
  }

  return payload;
}

async function fetchMovies() {
  setStatus("Loading movies...");

  const endpoint = state.mode === "liked" ? "/movies/likes" : "/movies";

  try {
    const response = await fetch(endpoint);
    if (!response.ok) {
      throw new Error("Could not load movies");
    }

    const movies = await response.json();
    renderMovies(movies);
    if (movies.length === 0) {
      setStatus("No movies found.");
    } else {
      setStatus("");
    }
  } catch (error) {
    moviesGrid.innerHTML = "";
    countEl.textContent = "0 movies";
    setStatus("Failed to load movies. Make sure the API is running.", true);
  }
}

function renderMovies(movies) {
  moviesGrid.innerHTML = "";
  countEl.textContent = `${movies.length} movies`;

  movies.forEach((movie, index) => {
    const card = document.createElement("article");
    card.className = "movie-card";
    card.style.animationDelay = `${index * 50}ms`;

    const liked = movie.liked === true;

    card.innerHTML = `
      <header class="movie-header">
        <h3>#${movie.id} ${movie.title}</h3>
        <span class="tag">${movie.year || "-"}</span>
      </header>
      <p class="meta">${movie.genre || "Unknown genre"} • ${movie.director || "Unknown director"}</p>
      <p class="description">${movie.description || "No description available."}</p>
      <footer class="actions">
        <button class="btn btn-like ${liked ? "active" : ""}" data-id="${movie.id}" data-action="like">
          ${liked ? "Liked" : "Like"}
        </button>
        <button class="btn btn-ghost" data-id="${movie.id}" data-action="dislike">Dislike</button>
        <button class="btn btn-danger" data-id="${movie.id}" data-action="delete">Delete</button>
      </footer>
    `;

    moviesGrid.appendChild(card);
  });
}

async function updateLike(movieId, action) {
  const method = action === "like" ? "PUT" : "DELETE";
  const endpoint = `/movies/likes/${movieId}`;
  try {
    const response = await fetch(endpoint, { method });
    if (!response.ok) {
      throw new Error("Request failed");
    }
    await fetchMovies();
  } catch (error) {
    setStatus("Could not update movie like status.", true);
  }
}

async function deleteMovie(movieId) {
  try {
    const response = await fetch(`/movies/${movieId}`, { method: "DELETE" });
    if (!response.ok) {
      throw new Error("Could not delete movie");
    }
    await fetchMovies();
  } catch (error) {
    setStatus("Could not delete movie.", true);
  }
}

async function createMovie(payload) {
  const response = await fetch("/movies", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });

  if (!response.ok) {
    const errorData = await response.json();
    throw new Error(errorData.error || "Could not create movie");
  }
}

async function updateMovie(movieId, payload) {
  const response = await fetch(`/movies/${movieId}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });

  if (!response.ok) {
    const errorData = await response.json();
    throw new Error(errorData.error || "Could not update movie");
  }
}

moviesGrid.addEventListener("click", async (event) => {
  const target = event.target;
  if (!(target instanceof HTMLButtonElement)) {
    return;
  }

  const movieId = target.dataset.id;
  const action = target.dataset.action;
  if (!movieId || !action) {
    return;
  }

  if (action === "like" || action === "dislike") {
    await updateLike(movieId, action);
  }

  if (action === "delete") {
    await deleteMovie(movieId);
  }
});

createForm.addEventListener("submit", async (event) => {
  event.preventDefault();
  const payload = moviePayloadFromForm(new FormData(createForm), false);
  try {
    await createMovie(payload);
    createForm.reset();
    setStatus("Movie created successfully.");
    await fetchMovies();
  } catch (error) {
    setStatus(error.message, true);
  }
});

updateForm.addEventListener("submit", async (event) => {
  event.preventDefault();
  const formData = new FormData(updateForm);
  const movieId = Number(formData.get("id"));
  const payload = moviePayloadFromForm(formData, true);

  try {
    await updateMovie(movieId, payload);
    updateForm.reset();
    setStatus(`Movie ${movieId} updated.`);
    await fetchMovies();
  } catch (error) {
    setStatus(error.message, true);
  }
});

refreshBtn.addEventListener("click", async () => {
  state.mode = "all";
  await fetchMovies();
});

loadLikedBtn.addEventListener("click", async () => {
  state.mode = state.mode === "liked" ? "all" : "liked";
  loadLikedBtn.textContent = state.mode === "liked" ? "Show All" : "Show Liked";
  await fetchMovies();
});

fetchMovies();

if (typeof module !== "undefined") {
  module.exports = {
    moviePayloadFromForm,
    renderMovies,
  };
}
