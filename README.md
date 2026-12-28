# React App Starter

A JavaScript starter for React 19, built with Vite. It includes routing, API requests, server state, forms, validation, and testing tools. Pair it with the [Node.js API Starter](https://github.com/bhattaraib58/nodejs-api-starter) for a full-stack setup.

## Start

Requires Node.js 24 and npm.

```sh
cp .env.example .env.local
npm ci
npm run dev
```

Edit `src/components/pages/Home/Home.js` to start building.

## Settings

The home page has one API example: `GET /health`. Set `VITE_API_BASE_URL` in `.env.local` to the API server base URL. The example file points to `http://0.0.0.0:8080`. `VITE_PORT` sets the Vite dev server port; the example uses `8848`.

Playwright runs its preview on `PLAYWRIGHT_PORT` (default `5199`).

_All `VITE_` values are bundled into the client, so do not put secrets in them._

## Commands

| Command            | What it does                    |
| ------------------ | ------------------------------- |
| `npm run dev`      | Start the dev server            |
| `npm run lint`     | Check formatting and lint rules |
| `npm test`         | Run unit tests                  |
| `npm run test:e2e` | Run browser tests               |
| `npm run build`    | Build to `dist/`                |
| `npm run check`    | Run lint, coverage, and build   |

Install Chromium for Playwright once with `npx playwright install --only-shell chromium`.

## Layout

```text
src/components/  Pages and shared UI
src/constants/   Route and API paths
src/hooks/       Query hooks
src/services/    API calls
src/utilities/   Axios and query clients
e2e/             Playwright tests
```

GitHub Actions runs checks and browser tests. A version increase in `package.json` triggers a GitHub release after merge to `main`.

[MIT license](LICENSE)
