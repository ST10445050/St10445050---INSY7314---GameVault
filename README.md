# GameVault Backend — INSY7314

Secure Node.js/Express GameVault backend implementing the cumulative Learning Unit work:

- Express API and environment configuration
- Root, about and health routes
- In-memory games with GET/POST endpoints and validation
- Refactored routes/controllers/middleware/data/config architecture
- HTTPS using a local self-signed certificate
- Helmet and custom Content Security Policy
- Restricted CORS using `CLIENT_ORIGIN`
- Registration/login with bcrypt password hashing
- JWT authentication and protected profile/game creation routes

## Project structure

```text
GameVault/
├── .gitignore
├── README.md
├── ssl_research.md
└── backend/
    ├── app.js
    ├── server.js
    ├── .env.example
    ├── generate-certificates.ps1
    ├── config/
    │   └── httpsConfig.js
    ├── controllers/
    │   ├── authController.js
    │   ├── gameController.js
    │   └── systemController.js
    ├── data/
    │   ├── games.js
    │   └── users.js
    ├── middleware/
    │   ├── authenticateToken.js
    │   ├── errorHandler.js
    │   ├── notFound.js
    │   ├── validateAuth.js
    │   └── validateGame.js
    ├── routes/
    │   ├── authRoutes.js
    │   ├── gameRoutes.js
    │   └── systemRoutes.js
    └── utils/
        └── generateToken.js
```

## Setup

From `GameVault/backend`:

```powershell
npm install
Copy-Item .env.example .env
node -e "console.log(require('crypto').randomBytes(64).toString('hex'))"
```

Paste the generated secret into `JWT_SECRET` in `.env`.

Generate the local certificate:

```powershell
.\generate-certificates.ps1
```

Then start the server:

```powershell
npm run dev
```

Expected URL:

```text
https://localhost:4000
```

Because the certificate is self-signed, Postman may require SSL certificate verification to be disabled for this localhost project only.

## Main endpoints

- `GET /`
- `GET /about`
- `GET /health`
- `GET /games`
- `GET /games/:id`
- `POST /games` — Bearer token required
- `POST /auth/register`
- `POST /auth/login`
- `GET /auth/profile` — Bearer token required

## CORS test

Send a request with:

```text
Origin: https://localhost:5173
```

The response should include `Access-Control-Allow-Origin: https://localhost:5173`.
