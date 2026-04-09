function validateMoviePayload(payload) {
  if (!payload || typeof payload !== "object") {
    return "Payload is required.";
  }

  const requiredFields = ["title", "year", "genre", "director", "description"];

  for (const field of requiredFields) {
    if (!(field in payload)) {
      return `${field} is required.`;
    }
  }

  if (typeof payload.title !== "string" || payload.title.trim().length < 2) {
    return "title must be a string with at least 2 characters.";
  }

  if (!Number.isInteger(payload.year) || payload.year < 1888 || payload.year > 2100) {
    return "year must be an integer between 1888 and 2100.";
  }

  if (typeof payload.genre !== "string" || payload.genre.trim().length < 2) {
    return "genre must be a string with at least 2 characters.";
  }

  if (typeof payload.director !== "string" || payload.director.trim().length < 2) {
    return "director must be a string with at least 2 characters.";
  }

  if (typeof payload.description !== "string" || payload.description.trim().length < 10) {
    return "description must be a string with at least 10 characters.";
  }

  if (
    payload.posterUrl !== undefined &&
    (typeof payload.posterUrl !== "string" || payload.posterUrl.trim().length < 5)
  ) {
    return "posterUrl must be a valid non-empty string when provided.";
  }

  if (payload.liked !== undefined && typeof payload.liked !== "boolean") {
    return "liked must be a boolean when provided.";
  }

  return null;
}

module.exports = validateMoviePayload;
