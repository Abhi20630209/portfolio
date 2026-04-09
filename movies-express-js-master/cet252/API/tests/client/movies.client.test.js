describe("Client movie helpers", () => {
  beforeEach(() => {
    document.body.innerHTML = `
      <div id="moviesGrid"></div>
      <div id="status"></div>
      <div id="count"></div>
      <button id="refreshBtn"></button>
      <button id="loadLikedBtn"></button>
      <form id="createForm"></form>
      <form id="updateForm"></form>
    `;

    global.fetch = jest.fn().mockResolvedValue({
      ok: true,
      json: async () => [],
    });
  });

  afterEach(() => {
    jest.resetModules();
    jest.clearAllMocks();
  });

  test("moviePayloadFromForm builds expected payload", () => {
    const form = document.createElement("form");
    form.innerHTML = `
      <input name="title" value="Inception" />
      <input name="year" value="2010" />
      <input name="genre" value="Sci-Fi" />
      <input name="director" value="Christopher Nolan" />
      <input name="posterUrl" value="https://example.com/inception.jpg" />
      <textarea name="description">Dream layers and heist.</textarea>
      <input type="checkbox" name="liked" checked />
    `;

    const { moviePayloadFromForm } = require("../../src/public/app.js");
    const payload = moviePayloadFromForm(new FormData(form), true);

    expect(payload.title).toBe("Inception");
    expect(payload.year).toBe(2010);
    expect(payload.liked).toBe(true);
  });

  test("renderMovies prints movie cards", () => {
    const { renderMovies } = require("../../src/public/app.js");

    renderMovies([
      {
        id: 1,
        title: "Interstellar",
        year: 2014,
        genre: "Sci-Fi",
        director: "Christopher Nolan",
        description: "A trip through a wormhole.",
        liked: false,
      },
    ]);

    const cards = document.querySelectorAll(".movie-card");
    expect(cards.length).toBe(1);
    expect(document.getElementById("count").textContent).toContain("1");
  });
});
