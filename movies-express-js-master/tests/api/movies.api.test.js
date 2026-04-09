const fs = require("fs");
const path = require("path");
const request = require("supertest");

const testDb = path.join(__dirname, "test-movies.sqlite");
process.env.DB_FILE = testDb;

const app = require("../../src/app");
const {
  initializeDatabase,
  seedDatabase,
  closeDatabase,
} = require("../../src/db/database");

describe("Movies API", () => {
  beforeAll(async () => {
    await initializeDatabase();
  });

  beforeEach(async () => {
    await seedDatabase();
  });

  afterAll(async () => {
    await closeDatabase();
    if (fs.existsSync(testDb)) {
      fs.unlinkSync(testDb);
    }
  });

  test("GET /movies returns seeded records", async () => {
    const response = await request(app).get("/movies");

    expect(response.status).toBe(200);
    expect(Array.isArray(response.body)).toBe(true);
    expect(response.body.length).toBeGreaterThanOrEqual(20);
  });

  test("POST /movies creates a movie", async () => {
    const payload = {
      title: "The Martian",
      year: 2015,
      genre: "Sci-Fi",
      director: "Ridley Scott",
      description: "An astronaut is stranded on Mars and must survive.",
      posterUrl: "https://example.com/martian.jpg",
      liked: false,
    };

    const response = await request(app).post("/movies").send(payload);

    expect(response.status).toBe(201);
    expect(response.body.movie.title).toBe(payload.title);
  });

  test("PUT /movies/:id updates a movie", async () => {
    const payload = {
      title: "Updated Movie",
      year: 2018,
      genre: "Drama",
      director: "Jane Doe",
      description: "Updated description for testing endpoint behavior.",
      posterUrl: "https://example.com/updated.jpg",
      liked: true,
    };

    const response = await request(app).put("/movies/1").send(payload);

    expect(response.status).toBe(200);
    expect(response.body.movie.title).toBe("Updated Movie");
    expect(response.body.movie.liked).toBe(true);
  });

  test("DELETE /movies/:id removes a movie", async () => {
    const response = await request(app).delete("/movies/1");

    expect(response.status).toBe(200);

    const getDeleted = await request(app).get("/movies/1");
    expect(getDeleted.status).toBe(404);
  });
});
