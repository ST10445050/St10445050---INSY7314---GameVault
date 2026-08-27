/*
 * Load environment variables before importing application modules that use
 * process.env values.
 */
require("dotenv").config();

const https = require("https");
const app = require("./app");
const getHttpsOptions = require("./config/httpsConfig");

/*
 * server.js has one main responsibility after refactoring: start HTTPS.
 */
const HTTPS_PORT = Number(process.env.HTTPS_PORT) || 4000;
const APP_NAME = process.env.APP_NAME || "GameVault API";

try {
    const httpsOptions = getHttpsOptions();
    const server = https.createServer(httpsOptions, app);

    server.listen(HTTPS_PORT, () => {
        console.log(
            `${APP_NAME} is running securely on https://localhost:${HTTPS_PORT}`
        );
    });
} catch (error) {
    console.error("GameVault could not start the HTTPS server.");
    console.error("Confirm that the local certificate files exist and match .env paths.");
    console.error(error.message);
    process.exit(1);
}
