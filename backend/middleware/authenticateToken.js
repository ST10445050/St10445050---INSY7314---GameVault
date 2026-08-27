const jwt = require("jsonwebtoken");

/*
 * Verifies Bearer JWTs for protected endpoints.
 * Node exposes HTTP header names in lowercase, so the standard Authorization
 * header is read through req.headers.authorization.
 */
const authenticateToken = (req, res, next) => {
    const authorizationHeader = req.headers.authorization;

    if (!authorizationHeader) {
        return res.status(401).json({
            error: "Authentication token is required."
        });
    }

    const parts = authorizationHeader.trim().split(/\s+/);

    if (parts.length !== 2 || parts[0].toLowerCase() !== "bearer" || !parts[1]) {
        return res.status(401).json({
            error: "Authorization header must use the Bearer token format."
        });
    }

    const jwtSecret = process.env.JWT_SECRET;

    if (!jwtSecret) {
        return res.status(500).json({
            error: "Authentication configuration is unavailable."
        });
    }

    try {
        const decoded = jwt.verify(parts[1], jwtSecret, {
            algorithms: ["HS256"],
            issuer: "gamevault-api",
            audience: "gamevault-client"
        });

        req.user = decoded;
        next();
    } catch (error) {
        if (error.name === "TokenExpiredError") {
            return res.status(401).json({
                error: "Authentication token has expired."
            });
        }

        return res.status(401).json({
            error: "Authentication token is invalid."
        });
    }
};

module.exports = authenticateToken;
