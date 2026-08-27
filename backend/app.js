const express = require("express");
const helmet = require("helmet");
const cors = require("cors");

const systemRoutes = require("./routes/systemRoutes");
const authRoutes = require("./routes/authRoutes");
const gameRoutes = require("./routes/gameRoutes");
const notFound = require("./middleware/notFound");
const errorHandler = require("./middleware/errorHandler");

/*
 * Creates the Express application.
 * server.js imports this configured app and attaches it to HTTPS.
 */
const app = express();

/*
 * HELMET + CUSTOM CONTENT SECURITY POLICY
 *
 * Helmet adds defensive HTTP response headers. Its CSP configuration tells
 * browsers which resource locations are trusted by this application.
 *
 * 'self' means the current origin only.
 * data: is allowed only for images so embedded data URLs can be displayed.
 * objectSrc 'none' blocks browser plug-ins.
 * frameAncestors 'none' prevents this application being embedded in frames.
 */
app.use(
    helmet({
        contentSecurityPolicy: {
            directives: {
                defaultSrc: ["'self'"],
                scriptSrc: ["'self'"],
                styleSrc: ["'self'"],
                fontSrc: ["'self'"],
                imgSrc: ["'self'", "data:"],
                connectSrc: ["'self'"],
                objectSrc: ["'none'"],
                frameAncestors: ["'none'"],
                baseUri: ["'self'"],
                formAction: ["'self'"]
            }
        }
    })
);

/*
 * CORS CONFIGURATION
 *
 * Browsers may call the API only from the configured React frontend origin.
 * Postman/curl are not governed by browser CORS enforcement.
 */
const clientOrigin = process.env.CLIENT_ORIGIN || "https://localhost:5173";

const corsOptions = {
    origin: clientOrigin,
    methods: ["GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"],
    allowedHeaders: ["Content-Type", "Authorization"],
    optionsSuccessStatus: 204
};

app.use(cors(corsOptions));

/*
 * JSON REQUEST-BODY PARSER
 * Must run before routes that need req.body.
 */
app.use(express.json({ limit: "100kb" }));

/*
 * ROUTES
 * Security middleware above these registrations applies to route responses.
 */
app.use("/", systemRoutes);
app.use("/auth", authRoutes);
app.use("/games", gameRoutes);

/*
 * ERROR PIPELINE
 * notFound must come after all valid routes.
 * errorHandler must be the final application middleware.
 */
app.use(notFound);
app.use(errorHandler);

module.exports = app;
