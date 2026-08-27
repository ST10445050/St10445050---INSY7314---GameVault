const bcrypt = require("bcrypt");
const users = require("../data/users");
const generateToken = require("../utils/generateToken");

const toSafeUser = (user) => ({
    id: user.id,
    name: user.name,
    email: user.email,
    role: user.role,
    createdAt: user.createdAt
});

/*
 * POST /auth/register
 * Creates a user after validateRegistration has cleaned the input.
 */
const register = async (req, res, next) => {
    try {
        const { name, email, password, role } = req.validatedRegistration;

        const existingUser = users.find((user) => user.email === email);

        if (existingUser) {
            return res.status(409).json({
                error: "An account with this email address already exists."
            });
        }

        const rounds = Number(process.env.BCRYPT_ROUNDS || 12);
        const safeRounds = Number.isInteger(rounds) && rounds >= 10 && rounds <= 15 ? rounds : 12;
        const passwordHash = await bcrypt.hash(password, safeRounds);

        const nextId = users.length > 0
            ? Math.max(...users.map((user) => user.id)) + 1
            : 1;

        const user = {
            id: nextId,
            name,
            email,
            passwordHash,
            role,
            createdAt: new Date().toISOString()
        };

        users.push(user);

        const token = generateToken(user);

        return res.status(201).json({
            success: true,
            message: "Registration successful.",
            token,
            user: toSafeUser(user)
        });
    } catch (error) {
        next(error);
    }
};

/*
 * POST /auth/login
 * Uses one generic error for unknown emails and incorrect passwords to avoid
 * revealing whether a particular account exists.
 */
const login = async (req, res, next) => {
    try {
        const { email, password } = req.validatedLogin;
        const user = users.find((currentUser) => currentUser.email === email);

        if (!user) {
            return res.status(401).json({
                error: "Invalid email or password."
            });
        }

        const passwordMatches = await bcrypt.compare(password, user.passwordHash);

        if (!passwordMatches) {
            return res.status(401).json({
                error: "Invalid email or password."
            });
        }

        const token = generateToken(user);

        return res.status(200).json({
            success: true,
            message: "Login successful.",
            token,
            user: toSafeUser(user)
        });
    } catch (error) {
        next(error);
    }
};

/*
 * GET /auth/profile
 * Runs only after authenticateToken has created req.user.
 */
const getProfile = (req, res) => {
    const user = users.find((currentUser) => currentUser.id === req.user.userId);

    if (!user) {
        return res.status(404).json({
            error: "User not found."
        });
    }

    return res.status(200).json({
        user: toSafeUser(user)
    });
};

module.exports = {
    register,
    login,
    getProfile
};
