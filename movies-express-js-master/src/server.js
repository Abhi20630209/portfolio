const app = require("./app");
const { initializeDatabase } = require("./db/database");

const port = process.env.PORT || 3001;

initializeDatabase()
    .then(() => {
        app.listen(port, () => {
            console.log(`Express running on port ${port}.`);
        });
    })
    .catch((error) => {
        console.error("Failed to initialize database:", error);
        process.exit(1);
    });
