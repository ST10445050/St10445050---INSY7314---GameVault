/*
 * Validates and cleans external game data before the create-game controller.
 * All client input is treated as untrusted.
 */
const validateGame = (req, res, next) => {
    const { title, genre, platform, releaseYear, ageRating } = req.body || {};

    if (
        title === undefined ||
        genre === undefined ||
        platform === undefined ||
        releaseYear === undefined ||
        ageRating === undefined
    ) {
        return res.status(400).json({
            error: "Title, genre, platform, release year and age rating are required."
        });
    }

    if (
        typeof title !== "string" ||
        typeof genre !== "string" ||
        typeof platform !== "string" ||
        typeof ageRating !== "string"
    ) {
        return res.status(400).json({
            error: "Title, genre, platform and age rating must be text."
        });
    }

    const cleanedTitle = title.trim();
    const cleanedGenre = genre.trim();
    const cleanedPlatform = platform.trim();
    const cleanedAgeRating = ageRating.trim().toUpperCase();

    if (!cleanedTitle || !cleanedGenre || !cleanedPlatform || !cleanedAgeRating) {
        return res.status(400).json({
            error: "Text fields may not be empty."
        });
    }

    if (
        cleanedTitle.length > 150 ||
        cleanedGenre.length > 80 ||
        cleanedPlatform.length > 80 ||
        cleanedAgeRating.length > 10
    ) {
        return res.status(400).json({
            error: "One or more text fields are too long."
        });
    }

    const currentYear = new Date().getFullYear();

    if (
        typeof releaseYear !== "number" ||
        !Number.isInteger(releaseYear) ||
        releaseYear < 1950 ||
        releaseYear > currentYear + 2
    ) {
        return res.status(400).json({
            error: `Release year must be a whole number between 1950 and ${currentYear + 2}.`
        });
    }

    const allowedAgeRatings = ["E", "E10+", "T", "M", "18"];

    if (!allowedAgeRatings.includes(cleanedAgeRating)) {
        return res.status(400).json({
            error: `Age rating must be one of: ${allowedAgeRatings.join(", ")}.`
        });
    }

    req.validatedGame = {
        title: cleanedTitle,
        genre: cleanedGenre,
        platform: cleanedPlatform,
        releaseYear,
        ageRating: cleanedAgeRating
    };

    next();
};

module.exports = validateGame;
