const { getDatabase } = require("../../db/database");

function normalize(movie) {
    if (!movie) {
        return null;
    }

    return {
        ...movie,
        liked: Boolean(movie.liked),
    };
}

async function getMovies() {
    const db = await getDatabase();
    const rows = await db.all("SELECT * FROM movies ORDER BY id ASC");
    return rows.map(normalize);
}

async function getMovieById(id) {
    const db = await getDatabase();
    const row = await db.get("SELECT * FROM movies WHERE id = ?", id);
    return normalize(row);
}

async function addMovie(newMovie) {
    const db = await getDatabase();
    const result = await db.run(
        `INSERT INTO movies (title, year, genre, director, description, posterUrl, liked)
         VALUES (?, ?, ?, ?, ?, ?, ?)`,
        newMovie.title,
        newMovie.year,
        newMovie.genre,
        newMovie.director,
        newMovie.description,
        newMovie.posterUrl || null,
        newMovie.liked ? 1 : 0
    );

    return getMovieById(result.lastID);
}

async function updateMovie(id, movieToUpdate) {
    const db = await getDatabase();
    const result = await db.run(
        `UPDATE movies
         SET title = ?, year = ?, genre = ?, director = ?, description = ?, posterUrl = ?, liked = ?, updatedAt = CURRENT_TIMESTAMP
         WHERE id = ?`,
        movieToUpdate.title,
        movieToUpdate.year,
        movieToUpdate.genre,
        movieToUpdate.director,
        movieToUpdate.description,
        movieToUpdate.posterUrl || null,
        movieToUpdate.liked ? 1 : 0,
        id
    );

    if (result.changes === 0) {
        return null;
    }

    return getMovieById(id);
}

async function deleteMovie(id) {
    const db = await getDatabase();
    const result = await db.run("DELETE FROM movies WHERE id = ?", id);
    return result.changes > 0;
}

async function getLikes() {
    const db = await getDatabase();
    const rows = await db.all("SELECT * FROM movies WHERE liked = 1 ORDER BY id ASC");
    return rows.map(normalize);
}

async function likeMovie(id) {
    const db = await getDatabase();
    const result = await db.run(
        "UPDATE movies SET liked = 1, updatedAt = CURRENT_TIMESTAMP WHERE id = ?",
        id
    );
    return result.changes > 0;
}

async function dislikeMovie(id) {
    const db = await getDatabase();
    const result = await db.run(
        "UPDATE movies SET liked = 0, updatedAt = CURRENT_TIMESTAMP WHERE id = ?",
        id
    );
    return result.changes > 0;
}

module.exports = {
    getMovies,
    getMovieById,
    addMovie,
    updateMovie,
    deleteMovie,
    getLikes,
    likeMovie,
    dislikeMovie,
};
