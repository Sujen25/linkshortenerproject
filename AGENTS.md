# Agent Instructions

These instructions apply to the entire `linkshortenerproject` repository. Treat them as the project-specific baseline for coding agents. Follow any more specific instruction file that applies to the files being changed, while preserving these repository-wide rules.

## Mandatory Pre-Code Requirement

- **Before generating, writing, or changing any code, first inspect [`docs/`](docs/) and read the complete contents of every individual instruction or guidance file relevant to the task. This is mandatory and must happen before producing any code, including snippets, patches, and tests.**
- If it is unclear which docs apply, read the potentially relevant files rather than guessing. Do not rely on this file, memory, or summaries as a substitute for reading them.
- If an applicable instruction file is missing or cannot be read, stop and ask for guidance before generating code.

## Start Here

- After completing the pre-code requirement above, inspect the relevant implementation and its callers. Preserve existing behavior unless the task explicitly changes it.
- Read all applicable guides in [`docs/`](docs/). Current guides include [`shadcn-ui.md`](docs/shadcn-ui.md) for UI work and [`clerk-authentication.md`](docs/clerk-authentication.md) for Clerk authentication, protected routes, redirects, and modal flows. Apply any other relevant instruction files added to `docs/` as well.
- Keep changes focused. Do not reformat or refactor unrelated code as part of a feature or fix.
- Do not assume a capability exists because it is planned or implied by the product name. Confirm the current code path and data model first.

## Project Snapshot

- This is a private Next.js App Router application using TypeScript, React, Tailwind CSS 4, Clerk, Neon serverless Postgres, and Drizzle ORM.
- The `@/*` TypeScript alias maps to the repository root.
- The application is still close to the create-next-app starter. Do not describe starter UI or scaffold files as established product behavior.
- Existing integrations include Clerk provider/middleware, sign-in and sign-up routes, a Neon connectivity endpoint, and database helpers in `lib/`. See the detailed docs before extending them.
- There is currently no test script in `package.json`, and no Drizzle schema or Drizzle config in this repository. Do not invent existing migration or test workflows; establish them explicitly when a task requires them.

## Non-Negotiable Practices

- Never expose secrets, credentials, private environment values, or raw database errors to clients. Do not commit `.env` values.
- Enforce authentication and authorization where data or operations are accessed. Clerk middleware is not, by itself, proof that a route is protected.
- Validate and normalize untrusted input at the boundary, and use parameterized SQL or Drizzle query APIs rather than interpolating values into SQL strings.
- Keep server-only code and credentials out of Client Components and browser bundles.
- Run the narrowest relevant check, then `npm run lint` for code changes when practical. Report checks that could not be run and why.
