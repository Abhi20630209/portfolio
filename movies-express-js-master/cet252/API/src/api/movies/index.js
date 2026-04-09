const express = require("express");
const router = express.Router();
const controller = require("./controllers");
const validateMoviePayload = require("../../utils/validateMoviePayload");

/**
 * @api {get} /movies Get all movies
 * @apiName GetMovies
 * @apiGroup Movies
 * @apiSuccess {Object[]} movies List of movies.
 */
router.get("/", async (req, res, next) => {
    try {
        const movies = await controller.getMovies();
        res.json(movies);
    } catch (error) {
        next(error);
    }
});

/**
 * @api {get} /movies/likes Get liked movies
 * @apiName GetLikedMovies
 * @apiGroup Movies
 * @apiSuccess {Object[]} movies List of liked movies.
 */
router.get("/likes", async (req, res, next) => {
    try {
        const likedMovies = await controller.getLikes();
        res.json(likedMovies);
    } catch (error) {
        next(error);
    }
});

/**
 * @api {get} /movies/:id Get a movie by id
 * @apiName GetMovieById
 * @apiGroup Movies
 * @apiParam {Number} id Movie unique id.
 * @apiError NotFound Movie does not exist.
 */
router.get("/:id", async (req, res, next) => {
    try {
        const movieById = await controller.getMovieById(req.params.id);

        if (movieById) {
            res.json(movieById);
    } else {
            res.status(404).json({
                error: `Movie with id ${req.params.id} was not found.`,
            });
    }
    } catch (error) {
        next(error);
    }
});

/**
 * @api {post} /movies Create movie
 * @apiName CreateMovie
 * @apiGroup Movies
 * @apiBody {String} title Movie title.
 * @apiBody {Number} year Release year.
 * @apiBody {String} genre Movie genre.
 * @apiBody {String} director Movie director.
 * @apiBody {String} description Movie description.
 * @apiBody {String} [posterUrl] Image URL.
 * @apiBody {Boolean} [liked] Liked flag.
 */
router.post("/", async (req, res, next) => {
    try {
        const validationError = validateMoviePayload(req.body);
        if (validationError) {
            return res.status(400).json({ error: validationError });
        }

        const newMovie = await controller.addMovie(req.body);
        res.status(201).json({
            message: "Movie created.",
            movie: newMovie,
        });
    } catch (error) {
        next(error);
    }
});

/**
 * @api {put} /movies/:id Update movie
 * @apiName UpdateMovie
 * @apiGroup Movies
 * @apiParam {Number} id Movie unique id.
 */
router.put("/:id", async (req, res, next) => {
    try {
        const validationError = validateMoviePayload(req.body);
        if (validationError) {
            return res.status(400).json({ error: validationError });
    }

        const updatedMovie = await controller.updateMovie(req.params.id, req.body);

        if (!updatedMovie) {
            return res.status(404).json({
                error: `Movie with id ${req.params.id} was not found.`,
            });
        }

        res.json({
            message: `Movie ${req.params.id} has been updated.`,
            movie: updatedMovie,
        });
    } catch (error) {
        next(error);
    }
});

/**
 * @api {delete} /movies/:id Delete movie
 * @apiName DeleteMovie
 * @apiGroup Movies
 * @apiParam {Number} id Movie unique id.
 */
router.delete("/:id", async (req, res, next) => {
    try {
        const movieIsDeleted = await controller.deleteMovie(req.params.id);

        if (!movieIsDeleted) {
            return res.status(404).json({
                error: "Movie not found.",
            });
        }

        res.status(200).json({
            message: `Movie (id: ${req.params.id}) has been deleted.`,
        });
    } catch (error) {
        next(error);
    }
});

/**
 * @api {put} /movies/likes/:id Like movie
 * @apiName LikeMovie
 * @apiGroup Movies
 * @apiParam {Number} id Movie unique id.
 */
router.put("/likes/:id", async (req, res, next) => {
    try {
        const result = await controller.likeMovie(req.params.id);

        if (!result) {
            return res.status(404).json({
                error: "Movie not found.",
            });
        }

        res.status(200).json({
            message: `Movie ${req.params.id} has been liked.`,
        });
    } catch (error) {
        next(error);
    }
});

/**
 * @api {delete} /movies/likes/:id Dislike movie
 * @apiName DislikeMovie
 * @apiGroup Movies
 * @apiParam {Number} id Movie unique id.
 */
router.delete("/likes/:id", async (req, res, next) => {
    try {
        const result = await controller.dislikeMovie(req.params.id);

        if (!result) {
            return res.status(404).json({
                error: "Movie not found.",
            });
    } else {
            res.status(200).json({
                message: `Movie ${req.params.id} has been disliked.`,
            });
    }
    } catch (error) {
        next(error);
    }
});

module.exports = router;
