<!-- .github/copilot-instructions.md - guidance for AI coding agents -->
# Copilot / AI agent instructions for Servly

Purpose: give a concise, actionable orientation so an AI coding agent can be productive immediately in this repository.

**Project Overview**:
- **Monorepo** split into `client/` and `server/`.
- `client/` is a Vite + React app (Tailwind present). Key dirs: `src/components`, `src/pages`, `src/services`, `src/styles`.
- `server/` uses a conventional Node backend layout under `server/src/`:
  - `config/` (DB, JWT, Paystack)
  - `controllers/` (business logic)
  - `routes/` (express route definitions)
  - `models/` (data schemas, e.g., `User.js`, `Gig.js`)
  - `middleware/` (auth, errorHandler, validation)
  - `utils/` (emailService, helpers)

**Big-picture data flow & responsibilities**:
- HTTP request -> `routes/*` -> `controllers/*` -> `models/*` (DB) and `utils/*` (payments, email).
- Auth checks live in `server/src/middleware/auth.js` and rely on `server/src/config/jwt.js`.
- Payment flows integrate with Paystack via `server/src/config/paystack.js` and `server/src/controllers/paymentController.js`.
- Frontend code calls backend via `client/src/services/*Service.js` which uses `client/src/services/api.js` (a centralized API wrapper).

**Where to make changes for common tasks (examples)**:
- Add a new API endpoint: create route in `server/src/routes/<X>Routes.js`, implement handler in `server/src/controllers/<X>Controller.js`, update/define model in `server/src/models/<X>.js` if persistent, and add client calls in `client/src/services/<x>Service.js`.
- Add client UI: create presentational logic in `client/src/components/` and page-level wiring in `client/src/pages/`. Use existing Tailwind classes in `client/src/styles/index.css`.

**Project-specific conventions** (discoverable patterns)
- Controllers: async functions that perform business logic and return JSON; errors route through `errorHandler.js`.
- Routes: minimal — only parse params/body and call controller functions.
- Models: named singular (e.g., `User.js`, `Gig.js`) and live under `server/src/models`.
- Middleware: use `auth.js` to gate protected routes; validation middleware is centralized in `middleware/validation.js`.
- API wrapper: use `client/src/services/api.js` to set base URL and attach auth token; individual service files (e.g., `authService.js`, `gigService.js`, `paymentService.js`, `userService.js`) contain resource-specific calls.

**Integration points & env**
- Server environment file: `server/.env` — expect keys for DB connection, `JWT_SECRET`, Paystack keys, email provider credentials.
- Payments: Paystack config under `server/src/config/paystack.js` and used by `paymentController.js`.
- Email: `server/src/utils/emailService.js` handles transactional emails.

**Developer workflows / quick commands** (verify `package.json` scripts before running):
- Client (dev):
  - `cd client && npm install`
  - `npm run dev` (starts Vite dev server)
  - `npm run build` (produce production build)
- Server (dev):
  - `cd server && npm install`
  - `npm run dev` or `node src/server.js` (check `server/package.json` for exact scripts)
  - If using nodemon: `npx nodemon src/server.js`

Note: the repository contains `server/src/server.js` and `server/src/app.js` (typical Express entrypoints) — open these first to confirm the exact startup command and any environment expectations.

**Debugging & tests**
- No explicit test folder found in root listing — check `package.json` in each package for `test` scripts.
- To debug server: run with `NODE_ENV=development` and use `nodemon` or `node --inspect` as needed.

**Files to read first (high signal)**
- `server/src/server.js`, `server/src/app.js`
- `server/src/config/database.js`, `server/src/config/jwt.js`, `server/src/config/paystack.js`
- `server/src/routes/*Routes.js` and `server/src/controllers/*Controller.js` for endpoint shape
- `server/src/models/*.js` for data schema expectations
- `server/.env` for required secrets
- `client/src/services/api.js` and `client/src/services/*.js` for how the frontend calls the backend

**Pull-request / change guidance for AI agents**
- Keep controllers focused on logic, keep routes thin and declarative.
- Reuse `utils/*` helpers for cross-cutting concerns (email, payment helpers).
- When adding new env keys, update `server/.env` sample (ask dev if they use a `.env.example`).

If anything in this doc seems incorrect or incomplete, say which files you'd like me to inspect and I will re-check and iterate.
