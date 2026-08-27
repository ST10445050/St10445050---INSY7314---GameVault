const express = require("express");
const {
    getAllGames,
    getGameById,
    createGame
} = require("../controllers/gameController");
const authenticateToken = require("../middleware/authenticateToken");
const validateGame = require("../middleware/validateGame");

const router = express.Router();

router.get("/", getAllGames);
router.get("/:id", getGameById);

/*
 * Security order matters:
 * 1. Authenticate the caller.
 * 2. Validate untrusted game input.
 * 3. Create the game.
 */
router.post("/", authenticateToken, validateGame, createGame);

module.exports = router;
