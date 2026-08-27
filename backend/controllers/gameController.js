const games = require("../data/games");

/*
 * GET /games
 * Returns every game in the temporary collection.
 */
const getAllGames = (req, res) => {
    return res.status(200).json({
        count: games.length,
        data: games
    });
};

/*
 * GET /games/:id
 * Returns one game after validating that the route ID is a whole number.
 */
const getGameById = (req, res) => {
    const gameId = Number(req.params.id);

    if (!Number.isInteger(gameId) || gameId <= 0) {
        return res.status(400).json({
            error: "Game ID must be a positive whole number."
        });
    }

    const game = games.find((currentGame) => currentGame.id === gameId);

    if (!game) {
        return res.status(404).json({
            error: "Game not found."
        });
    }

    return res.status(200).json({
        data: game
    });
};

/*
 * POST /games
 * Creates a game using data already checked and cleaned by validateGame.
 * Authentication runs before validation in gameRoutes.js.
 */
const createGame = (req, res) => {
    const validatedGame = req.validatedGame;

    const nextId =
        games.length > 0
            ? Math.max(...games.map((game) => game.id)) + 1
            : 1;

    const newGame = {
        id: nextId,
        ...validatedGame,
        available: true
    };

    games.push(newGame);

    return res.status(201).json({
        message: "Game created successfully.",
        data: newGame
    });
};

module.exports = {
    getAllGames,
    getGameById,
    createGame
};
