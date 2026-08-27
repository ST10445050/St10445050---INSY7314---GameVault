const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/*
 * Public registration validation.
 * The backend assigns role="user" itself so a client cannot self-promote.
 */
const validateRegistration = (req, res, next) => {
    const { name, email, password } = req.body || {};

    if (!name || !email || !password) {
        return res.status(400).json({
            error: "Name, email and password are required."
        });
    }

    if (
        typeof name !== "string" ||
        typeof email !== "string" ||
        typeof password !== "string"
    ) {
        return res.status(400).json({
            error: "Name, email and password must be text."
        });
    }

    const cleanedName = name.trim();
    const cleanedEmail = email.trim().toLowerCase();

    if (cleanedName.length < 2 || cleanedName.length > 80) {
        return res.status(400).json({
            error: "Name must contain between 2 and 80 characters."
        });
    }

    if (!EMAIL_PATTERN.test(cleanedEmail)) {
        return res.status(400).json({
            error: "A valid email address is required."
        });
    }

    if (password.length < 8 || password.length > 128) {
        return res.status(400).json({
            error: "Password must contain between 8 and 128 characters."
        });
    }

    if (!/[A-Z]/.test(password)) {
        return res.status(400).json({ error: "Password must contain an uppercase letter." });
    }

    if (!/[a-z]/.test(password)) {
        return res.status(400).json({ error: "Password must contain a lowercase letter." });
    }

    if (!/[0-9]/.test(password)) {
        return res.status(400).json({ error: "Password must contain a number." });
    }

    if (!/[^A-Za-z0-9]/.test(password)) {
        return res.status(400).json({ error: "Password must contain a special character." });
    }

    req.validatedRegistration = {
        name: cleanedName,
        email: cleanedEmail,
        password,
        role: "user"
    };

    next();
};

/*
 * Validates and normalises login credentials before controller logic runs.
 */
const validateLogin = (req, res, next) => {
    const { email, password } = req.body || {};

    if (!email || !password) {
        return res.status(400).json({
            error: "Email and password are required."
        });
    }

    if (typeof email !== "string" || typeof password !== "string") {
        return res.status(400).json({
            error: "Email and password must be text."
        });
    }

    const cleanedEmail = email.trim().toLowerCase();

    if (!EMAIL_PATTERN.test(cleanedEmail)) {
        return res.status(400).json({
            error: "A valid email address is required."
        });
    }

    req.validatedLogin = {
        email: cleanedEmail,
        password
    };

    next();
};

module.exports = {
    validateRegistration,
    validateLogin
};
