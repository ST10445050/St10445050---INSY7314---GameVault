const jwt = require("jsonwebtoken");

/*
 * Creates a signed JWT containing only the identity/authorisation data needed
 * by protected routes. Passwords and password hashes are never put in a JWT.
 */
const generateToken = (user) => {
    const jwtSecret = process.env.JWT_SECRET;

    if (!jwtSecret) {
        throw new Error("JWT_SECRET is not configured.");
    }

    return jwt.sign(
        {
            userId: user.id,
            email: user.email,
            role: user.role
        },
        jwtSecret,
        {
            algorithm: "HS256",
            expiresIn: process.env.JWT_EXPIRES_IN || "1h",
            issuer: "gamevault-api",
            audience: "gamevault-client"
        }
    );
};

module.exports = generateToken;
