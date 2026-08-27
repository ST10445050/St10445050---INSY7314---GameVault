/*
 * Central Express error handler.
 * Internal error details are logged server-side but not exposed to clients.
 */
const errorHandler = (err, req, res, next) => {
    console.error(err);

    if (res.headersSent) {
        return next(err);
    }

    return res.status(500).json({
        error: "An unexpected server error occurred."
    });
};

module.exports = errorHandler;
