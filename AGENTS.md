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

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-feedback -->

## Report Next.js feedback

The project owner enabled `experimental.agentFeedback`, authorizing this feedback pass. When enabled, `next dev` writes this block and restores it if removed. Commit `AGENTS.md` with your work to keep the tree clean.

During the current user request, retain anonymized facts as feedback candidates for meaningful or recurring Next.js issues:

- Crashes, hangs, OOMs, or unexpected slowness
- Incorrect behavior, output, errors, or diagnostics
- Missing, unclear, or conflicting documentation
- Unexpected CLI, codemod, Skill, or upgrade behavior and non-obvious workarounds

Continue the current user request without reporting immediately. Routine debugging is not feedback. Verify changes before retaining them as feedback candidates. Never retain code, logs, paths, URLs, secrets, personal information, or project-specific data.

Retain qualifying friction even if it is later fixed or worked around; record the final outcome during the reporting pass.

Before the final response, run one reporting pass. If candidates remain, from this file's directory run `npx --no-install next internal agent-feedback-instructions` once without piping or truncating its output. Follow its output or error guidance. If a network sandbox blocks it, retry with network access; if it still returns no output, continue normally.

<!-- END:nextjs-agent-feedback -->
