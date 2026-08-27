/*
 * Controller for the root endpoint.
 * Confirms that the GameVault API is running.
 */
const getRoot = (req, res) => {
    const appName = process.env.APP_NAME || "GameVault API";

    return res.status(200).json({
        application: appName,
        message: "Welcome to the GameVault API"
    });
};

/*
 * Controller for the about endpoint.
 * Describes the application and its current development stage.
 */
const getAbout = (req, res) => {
    const appName = process.env.APP_NAME || "GameVault API";

    return res.status(200).json({
        application: appName,
        description: "GameVault is a secure video game collection and review platform.",
        purpose: "It provides a backend API for managing game information securely.",
        developmentStage: "Learning Unit 2 - secure backend development"
    });
};

/*
 * Controller for the health-check endpoint.
 * Monitoring systems can use this route to verify that the API responds.
 */
const getHealth = (req, res) => {
    const appName = process.env.APP_NAME || "GameVault API";

    return res.status(200).json({
        application: appName,
        status: "OK",
        protocol: "HTTPS",
        environment: process.env.NODE_ENV || "development",
        timestamp: new Date().toISOString()
    });
};

module.exports = {
    getRoot,
    getAbout,
    getHealth
};
