# React App Starter

A client-side React 19 starter with JavaScript and JSX, Vite, Vitest and plain CSS. Runs independently or alongside [Node.js API Starter](https://github.com/bhattaraib58/nodejs-api-starter).

## Quick start

Use Node 24 (see [`.nvmrc`](.nvmrc)) and npm.

```sh
npm ci
npm run dev
```

Open the URL printed by Vite, usually [localhost:5173](http://localhost:5173). Edit [src/App.jsx](src/App.jsx) to see changes. No environment file or API key is required.

## Connect Express

1. Start the API in its own checkout with `npm run start:dev`.
2. Copy [`.env.example`](.env.example) to `.env.local` in this project and set `VITE_API_BASE_URL=http://localhost:8080`. Append the server's `APP_BASE_PATH` if configured.
3. Restart Vite. The playground should show **Live API**. Select `/health`, `/ready` or `/test` and click **Run** to inspect the HTTP status and JSON.

An empty URL selects **Mock API** and uses local examples. Live failures stay visible. Requests time out after ten seconds. For cross-origin deployments, allow the frontend origin in the server's `CORS_ORIGINS`. Vite embeds public settings at build time. Keep secrets on the server.

## Commands

| Command                              | Purpose                                           |
| ------------------------------------ | ------------------------------------------------- |
| `npm run dev` or `npm run start:dev` | Start Vite with hot reload                        |
| `npm run lint` or `npm run lint:fix` | Check or fix Prettier and ESLint issues           |
| `npm test` or `npm run test:watch`   | Run Vitest once or watch for changes              |
| `npm run test:coverage`              | Generate a coverage report under `coverage/`      |
| `npm run build`                      | Build static files in `dist/`                     |
| `npm start`                          | Preview the existing build locally                |
| `npm run check`                      | Run the same lint, coverage and build steps as CI |

## Developer tooling

`npm ci` sets up Husky through the `prepare` script. On commit, lint-staged runs ESLint with automatic fixes on staged JavaScript and JSX, then formats those files with Prettier. It also formats staged CSS, HTML, JSON, Markdown and YAML. Unresolved lint errors or warnings block the commit. CI skips hook installation and runs `npm run check` across the project.

If a formatting fix overlaps an unstaged edit in the same file, lint-staged can stop and restore the original changes. Format the file first, then use `git add -p` to select the intended edits again.

Write local imports from the root of `src/` in both the app and tests. Keep package imports unchanged. Avoid naming files or directories directly under `src/` after installed packages.

```js
import { request } from 'features/api/client';
```

[EditorConfig](.editorconfig) sets two-space indentation and LF line endings. Document reusable functions with JSDoc where the inputs or return value need explanation, as in [the API client](src/features/api/client.js).

## Make it yours

- Replace the demo in `src/App.jsx` and update `index.html`, `public/` and `package.json` with your branding and links. Remove unused demo styles, components and tests.
- Keep related UI and data access together, as in [src/features/api](src/features/api). Test user interactions in [tests](tests) with React Testing Library. The test config forces mock mode so local environment files can't redirect unit tests to a live service.
- Add React Router when screens need their own URLs. Consider TanStack Query once multiple views share remote data or need caching and invalidation.
- Deploy `dist/` at the root of a static host after building with your public API URL. If you add history-based routing, configure a fallback to `index.html` for app routes.

[MIT license](LICENSE)
