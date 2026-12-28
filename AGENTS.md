# AGENTS.md

## Project conventions

- Follow the existing layout: pages under `src/components/pages`, shared UI under `src/components/common`, CSS modules beside components, and API paths, hooks, services, and shared clients in their existing folders.
- Use the shared Axios client in `src/utilities/httpUtil.js` for API calls and TanStack Query for server state. Keep endpoint paths in `src/constants/endpoints.js`.
- Use React Hook Form and Zod for forms that need validation. Do not add a form or abstraction when the feature does not need one.
- Keep unit and component tests under `src/`; keep browser end-to-end tests under `e2e/`.
- Keep changes focused. Remove code only after checking that it is not referenced.

## Styling

- Preserve the existing CSS structure and use component CSS modules for component-specific styles.
- Use Prettier for formatting and ESLint for JavaScript and JSX rules.
- Write JSDoc for functions, components, hooks, and methods in `src/`. Include typed parameter descriptions and a typed `@returns` description. Async functions must document their promise return.

## AI-assisted development

- Read the relevant source and inspect `git status` before editing. Preserve user changes, staged edits, and intentional deletions.
- Do not recreate removed components or files unless the user requests them.
- Explain assumptions when an API, route, or environment setting is unclear. Prefer the project’s configured example API and routes.

## Git workflow

- Work on one task at a time. Summarize changes and verification, propose a Conventional Commit message and wait for explicit approval before each commit.
- Inspect staged and unstaged changes. Commit only approved files and preserve unrelated work, including staged changes.
- Use the repository owner’s configured Git identity for all commits. Never add the assistant as author, committer or co-author, or include assistant attribution trailers.
