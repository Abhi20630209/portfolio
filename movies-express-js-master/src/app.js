const express = require("express");
const morgan = require("morgan");
const cors = require("cors");
const path = require("path");
const moviesRouter = require("./api/movies");

const app = express();

app.use(cors());
app.use(express.json());
app.use(morgan("dev"));

app.use("/", express.static(path.join(__dirname, "public")));
app.use("/movies", moviesRouter);

app.use((req, res) => {
  res.status(404).json({
    error: "Route not found",
    path: req.path,
  });
});

app.use((err, req, res, next) => {
  const status = err.status || 500;
  res.status(status).json({
    error: err.message || "Internal server error",
  });
});

module.exports = app;