const fs = require("fs");
const path = require("path");

/*
 * Reads the local TLS private key and certificate using paths from .env.
 * Certificate files are intentionally excluded from Git via .gitignore.
 */
const getHttpsOptions = () => {
    const sslKeyPath = process.env.SSL_KEY_PATH || "certificates/privatekey.pem";
    const sslCertPath = process.env.SSL_CERT_PATH || "certificates/certificate.pem";

    const resolvedKeyPath = path.resolve(__dirname, "..", sslKeyPath);
    const resolvedCertPath = path.resolve(__dirname, "..", sslCertPath);

    return {
        key: fs.readFileSync(resolvedKeyPath),
        cert: fs.readFileSync(resolvedCertPath)
    };
};

module.exports = getHttpsOptions;
