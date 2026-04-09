const API_BASE = "http://localhost:3001";
const state = { mode: "all" };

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

function payload(formData, includeLiked) {
  const data = {
    title: formData.get("title").trim(),
    year: Number(formData.get("year")),
    genre: formData.get("genre").trim(),
    director: formData.get("director").trim(),
    description: formData.get("description").trim(),
    posterUrl: formData.get("posterUrl").trim() || undefined,
  };

  if (includeLiked) {
    data.liked = formData.get("liked") === "on";
  }

  return data;
}

async function getMovies() {
  setStatus("Loading movies...");
  const endpoint = state.mode === "liked" ? `${API_BASE}/movies/likes` : `${API_BASE}/movies`;
  try {
    const response = await fetch(endpoint);
    if (!response.ok) throw new Error("Failed to load");
    const movies = await response.json();
    renderMovies(movies);
    setStatus(movies.length ? "" : "No movies found.");
  } catch (error) {
    setStatus("Could not load movies. Ensure API is running on port 3001.", true);
    moviesGrid.innerHTML = "";
    countEl.textContent = "0 movies";
  }
}

function renderMovies(movies) {
  moviesGrid.innerHTML = "";
  countEl.textContent = `${movies.length} movies`;

  movies.forEach((movie) => {
    const card = document.createElement("article");
    card.className = "movie-card";
    card.innerHTML = `
      <header class="movie-header">
        <h3>#${movie.id} ${movie.title}</h3>
        <span class="tag">${movie.year}</span>
      </header>
      <p class="meta">${movie.genre} • ${movie.director}</p>
      <p>${movie.description}</p>
      <footer class="actions">
        <button class="btn btn-like ${movie.liked ? "active" : ""}" data-id="${movie.id}" data-action="like">${movie.liked ? "Liked" : "Like"}</button>
        <button class="btn btn-ghost" data-id="${movie.id}" data-action="dislike">Dislike</button>
        <button class="btn btn-danger" data-id="${movie.id}" data-action="delete">Delete</button>
      </footer>
    `;
    moviesGrid.appendChild(card);
  });
}

async function send(endpoint, options) {
  const response = await fetch(`${API_BASE}${endpoint}`, options);
  if (!response.ok) {
    const errorData = await response.json().catch(() => ({}));
    throw new Error(errorData.error || "Request failed");
  }
}

moviesGrid.addEventListener("click", async (event) => {
  const target = event.target;
  if (!(target instanceof HTMLButtonElement)) return;
  const id = target.dataset.id;
  const action = target.dataset.action;
  if (!id || !action) return;

  try {
    if (action === "like") await send(`/movies/likes/${id}`, { method: "PUT" });
    if (action === "dislike") await send(`/movies/likes/${id}`, { method: "DELETE" });
    if (action === "delete") await send(`/movies/${id}`, { method: "DELETE" });
    await getMovies();
  } catch (error) {
    setStatus(error.message, true);
  }
});

createForm.addEventListener("submit", async (event) => {
  event.preventDefault();
  try {
    await send("/movies", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload(new FormData(createForm), false)),
    });
    createForm.reset();
    await getMovies();
  } catch (error) {
    setStatus(error.message, true);
  }
});

updateForm.addEventListener("submit", async (event) => {
  event.preventDefault();
  const formData = new FormData(updateForm);
  const id = Number(formData.get("id"));

  try {
    await send(`/movies/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload(formData, true)),
    });
    updateForm.reset();
    await getMovies();
  } catch (error) {
    setStatus(error.message, true);
  }
});

refreshBtn.addEventListener("click", async () => {
  state.mode = "all";
  loadLikedBtn.textContent = "Show Liked";
  await getMovies();
});

loadLikedBtn.addEventListener("click", async () => {
  state.mode = state.mode === "liked" ? "all" : "liked";
  loadLikedBtn.textContent = state.mode === "liked" ? "Show All" : "Show Liked";
  await getMovies();
});

getMovies();
