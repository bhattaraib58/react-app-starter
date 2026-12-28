# React App Starter

A client-side React 19 starter with JavaScript and JSX, Vite, Vitest and plain CSS. Runs independently or alongside [Node.js API Starter](https://github.com/bhattaraib58/nodejs-api-starter).

## Quick start

Use the Node 24 version in [`.nvmrc`](.nvmrc) and npm.

```sh
npm ci
npm run dev
```

Open the URL printed by Vite, usually [localhost:5173](http://localhost:5173). Edit [src/components/pages/Home/Home.js](src/components/pages/Home/Home.js) to see changes. No environment file or API key is required.

## Create a project from this starter

Once the owner enables **Template repository** in [GitHub settings](https://github.com/bhattaraib58/react-app-starter/settings), choose [Use this template](https://github.com/bhattaraib58/react-app-starter/generate). Clone the new repository, update the package name and repository links, and run `npm install --package-lock-only` to sync the lockfile.

## Connect Express

1. Start the API in its own checkout with `npm run start:dev`.
2. Copy [`.env.example`](.env.example) to `.env.local` in this project and set `VITE_API_BASE_URL=http://localhost:8080`. Append the server's `APP_BASE_PATH` if configured.
3. Restart Vite. The playground should show **Live API**. Select `/health`, `/ready` or `/test` and click **Run** to inspect the HTTP status and JSON.

An empty URL selects **Mock API** and uses local examples. Live failures stay visible. For cross-origin deployments, allow the frontend origin in the server's `CORS_ORIGINS`. Vite embeds public settings at build time. Keep secrets on the server.

Open [the playground](http://localhost:5173/playground) to change the request timeout. TanStack Query caches results by endpoint. Click **Run** to refresh.

## Project structure

- [App.jsx](src/App.jsx) loads shared styles and the [query client](src/utilities/queryClient.js). [Router.js](src/components/Router.js) maps [route constants](src/constants/routes.js) to pages inside [AppPortal](src/components/AppPortal.js).
- Put pages in [components/pages](src/components/pages) and shared UI in [components/common](src/components/common). Each folder contains an `index.js`, a named component and its CSS module. Shared resets and typography live in [styles](src/styles).
- Define API paths in [endpoints.js](src/constants/endpoints.js). [Services](src/services) call Axios, [hooks](src/hooks) manage queries and [validators](src/validators) hold form rules.

## HTTP requests

[utilities/httpUtil](src/utilities/httpUtil.js) configures Axios with `appConfig.baseApiURI`. Requests return the Axios response. Failures expose `errors`, `originalResponse` and `status`.

```js
import { get } from 'utilities/httpUtil';

const { data } = await get('/health');
```

The auth imports, token header and login redirect in the utility are commented out until the app provides those dependencies.

## Commands

| Command                              | Purpose                                           |
| ------------------------------------ | ------------------------------------------------- |
| `npm run dev` or `npm run start:dev` | Start Vite with hot reload                        |
| `npm run lint` or `npm run lint:fix` | Check or fix Prettier and ESLint issues           |
| `npm test` or `npm run test:watch`   | Run Vitest once or watch for changes              |
| `npm run test:coverage`              | Generate a coverage report under `coverage/`      |
| `npm run build`                      | Build static files in `dist/`                     |
| `npm start`                          | Preview the existing build locally                |
| `npm run check`                      | Run lint, coverage and the production build       |
| `npm run test:e2e`                   | Run the Chromium suite against a separate preview |

## CI and releases

[CI](.github/workflows/ci.yml) runs on pull requests, pushes to `main` and manual dispatch. It runs `npm run check` and the Chromium suite. The [PR template](.github/PULL_REQUEST_TEMPLATE.md) includes verification and release notes.

- Vitest requires at least 80% coverage for lines, statements and functions and 70% for branches. Adjust the thresholds in [vite.config.js](vite.config.js).
- ESLint runs the recommended JSX accessibility rules. The npm override keeps ESLint 10 because `eslint-plugin-jsx-a11y` 6.10.2 declares peer support through ESLint 9.

For a release, run `npm version patch --no-git-tag-version` (or use `minor` or `major`) and include both package files in the PR. After a successful merge to `main`, a version increase creates a GitHub release with generated notes. Prerelease versions receive the prerelease flag.

Direct pushes and the initial addition of `package.json` skip automatic publishing. To publish the current version manually, run **CI** from the Actions tab on `main`. Existing releases are skipped. A conflicting tag blocks publication.

## Developer tooling

`npm ci` sets up Husky through the `prepare` script. On commit, lint-staged runs ESLint on staged JavaScript and JSX and Prettier on supported files. Prettier handles CSS formatting. Unresolved lint errors or warnings block the commit. CI skips hook installation and runs `npm run check` across the project.

Leave a blank line after the import block, before `return` and `throw`, and around standalone hook calls and function declarations. Consecutive assignments such as `const value = useWatch(...)` can stay together. Use ES module imports, strict equality and explicit type conversions. Only `console.warn` and `console.error` are allowed.

If a formatting fix overlaps an unstaged edit in the same file, lint-staged can stop and restore the original changes. Format the file first, then use `git add -p` to select the intended edits again.

Write local imports from the root of `src/` in both the app and tests. Keep package imports unchanged. Avoid naming files or directories directly under `src/` after installed packages.

```js
import ROUTES from 'constants/routes';
```

[EditorConfig](.editorconfig) sets two-space indentation and LF line endings. ESLint requires JSDoc for functions, components, hooks and methods in `src/`, including functions assigned to variables. Document each parameter with a typed `@param` and describe the return type and value with `@returns`. Async functions must document their promise. Inline callbacks are exempt. See [the playground service](src/services/playground.js) for an example.

Run `npx playwright install --only-shell chromium` once, then `npm run test:e2e`. Playwright serves an isolated build on port 5199 and intercepts API requests.

## Make it yours

- Replace the demo in `src/components/pages/Home/Home.js` and update `index.html`, `src/assets/` and `package.json` with your branding and links. Remove unused demo styles, components and tests.
- Test user interactions in [src/**tests**](src/__tests__) with React Testing Library. The test config forces mock mode so local environment files can't redirect unit tests to a live service.
- Deploy `dist/` at the root of a static host after building with your public API URL. Configure a fallback to `index.html` for app routes so direct visits to `/playground` work.

[MIT license](LICENSE)
