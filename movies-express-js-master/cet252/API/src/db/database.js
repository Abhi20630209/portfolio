const path = require("path");
const sqlite3 = require("sqlite3");
const { open } = require("sqlite");

const dbFilePath = process.env.DB_FILE || path.join(__dirname, "movies.sqlite");
let db;

const seedMovies = [
  ["The Shawshank Redemption", 1994, "Drama", "Frank Darabont", "Two imprisoned men bond over a number of years while finding redemption.", "https://images.unsplash.com/photo-1489599511986-cf0d42f8f7f4", 1],
  ["Inception", 2010, "Sci-Fi", "Christopher Nolan", "A skilled thief enters dreams to steal and plant ideas.", "https://images.unsplash.com/photo-1536440136628-849c177e76a1", 0],
  ["Spirited Away", 2001, "Animation", "Hayao Miyazaki", "A girl enters a spirit world and must find her way home.", "https://images.unsplash.com/photo-1478720568477-152d9b164e26", 0],
  ["The Dark Knight", 2008, "Action", "Christopher Nolan", "Batman faces the Joker in a battle for Gotham's soul.", "https://images.unsplash.com/photo-1485846234645-a62644f84728", 1],
  ["Parasite", 2019, "Thriller", "Bong Joon-ho", "A poor family infiltrates a wealthy household with unforeseen results.", "https://images.unsplash.com/photo-1440404653325-ab127d49abc1", 0],
  ["Interstellar", 2014, "Sci-Fi", "Christopher Nolan", "Explorers travel through a wormhole to save humanity.", "https://images.unsplash.com/photo-1440404653325-ab127d49abc1", 1],
  ["Arrival", 2016, "Sci-Fi", "Denis Villeneuve", "A linguist communicates with aliens to prevent global conflict.", "https://images.unsplash.com/photo-1517604931442-7e0c8ed2963c", 0],
  ["Whiplash", 2014, "Drama", "Damien Chazelle", "A young drummer is pushed to extremes by a demanding teacher.", "https://images.unsplash.com/photo-1507874457470-272b3c8d8ee2", 0],
  ["The Matrix", 1999, "Sci-Fi", "Wachowskis", "A hacker discovers reality is a simulation.", "https://images.unsplash.com/photo-1487180144351-b8472da7d491", 1],
  ["Pulp Fiction", 1994, "Crime", "Quentin Tarantino", "Interwoven stories of crime in Los Angeles.", "https://images.unsplash.com/photo-1470229722913-7c0e2dbbafd3", 0],
  ["The Godfather", 1972, "Crime", "Francis Ford Coppola", "The aging patriarch of a crime dynasty transfers control to his son.", "https://images.unsplash.com/photo-1489599511986-cf0d42f8f7f4", 0],
  ["The Social Network", 2010, "Biography", "David Fincher", "The rise of Facebook and legal disputes behind it.", "https://images.unsplash.com/photo-1497032628192-86f99bcd76bc", 0],
  ["Dune", 2021, "Sci-Fi", "Denis Villeneuve", "A noble family battles for control of a desert planet.", "https://images.unsplash.com/photo-1517602302552-471fe67acf66", 0],
  ["The Grand Budapest Hotel", 2014, "Comedy", "Wes Anderson", "A concierge and lobby boy navigate political upheaval and mystery.", "https://images.unsplash.com/photo-1513106580091-1d82408b8cd6", 0],
  ["Mad Max: Fury Road", 2015, "Action", "George Miller", "Survivors race across a wasteland for freedom.", "https://images.unsplash.com/photo-1469474968028-56623f02e42e", 1],
  ["La La Land", 2016, "Musical", "Damien Chazelle", "An actress and musician fall in love while chasing dreams.", "https://images.unsplash.com/photo-1489515217757-5fd1be406fef", 0],
  ["Coco", 2017, "Animation", "Lee Unkrich", "A young musician enters the Land of the Dead.", "https://images.unsplash.com/photo-1478720568477-152d9b164e26", 0],
  ["Get Out", 2017, "Horror", "Jordan Peele", "A weekend visit reveals disturbing truths.", "https://images.unsplash.com/photo-1460881680858-30d872d5b530", 0],
  ["Blade Runner 2049", 2017, "Sci-Fi", "Denis Villeneuve", "A new blade runner uncovers a long-buried secret.", "https://images.unsplash.com/photo-1517602302552-471fe67acf66", 0],
  ["Everything Everywhere All at Once", 2022, "Sci-Fi", "Daniels", "A laundromat owner is drawn into a multiverse adventure.", "https://images.unsplash.com/photo-1524985069026-dd778a71c7b4", 1]
];

async function getDatabase() {
  if (!db) {
    db = await open({
      filename: dbFilePath,
      driver: sqlite3.Database,
    });
  }

  return db;
}

async function initializeDatabase() {
  const database = await getDatabase();

  await database.exec(`
    CREATE TABLE IF NOT EXISTS movies (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      title TEXT NOT NULL,
      year INTEGER NOT NULL,
      genre TEXT NOT NULL,
      director TEXT NOT NULL,
      description TEXT NOT NULL,
      posterUrl TEXT,
      liked INTEGER NOT NULL DEFAULT 0,
      createdAt TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
      updatedAt TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
    );
  `);

  const { count } = await database.get("SELECT COUNT(*) AS count FROM movies");
  if (count < 20) {
    await seedDatabase();
  }
}

async function seedDatabase() {
  const database = await getDatabase();
  await database.exec("DELETE FROM movies");
  await database.exec("DELETE FROM sqlite_sequence WHERE name = 'movies'");

  for (const movie of seedMovies) {
    await database.run(
      `INSERT INTO movies (title, year, genre, director, description, posterUrl, liked)
       VALUES (?, ?, ?, ?, ?, ?, ?)` ,
      movie
    );
  }
}

async function closeDatabase() {
  if (db) {
    await db.close();
    db = null;
  }
}

module.exports = {
  getDatabase,
  initializeDatabase,
  seedDatabase,
  closeDatabase,
};
