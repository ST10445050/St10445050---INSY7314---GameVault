/*
 * Runs only when no earlier route matched the request.
 */
const notFound = (req, res) => {
    return res.status(404).json({
        error: "Route not found."
    });
};

module.exports = notFound;
