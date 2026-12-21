# Dashboard link management (short design)

## Intent
`/dashboard` shows the signed-in user's short links and lets them create, edit and delete links. Users choose their own slug.

## Goals
- List only links where `links.userId` equals the Clerk user ID, newest first.
- Create, update and delete links, with inline validation errors.
- Copy-short-link action and an empty state.

## Non-goals
- Click analytics, bulk actions, pagination, search, link expiry.
- Changing the redirect route (`app/[slug]/route.ts`) or the `links` schema.

## Anti-goals
- A user ever reading or modifying another user's link.
- Creating a slug the redirect route cannot serve or that shadows a real route.
- Raw database errors reaching the client.

## Constraints
- `docs/clerk-authentication.md`: auth is enforced at the route; `/dashboard` keeps `auth.protect()`.
- `docs/shadcn-ui.md`: every UI element is a shadcn component added via the shadcn CLI into `components/ui/`; no custom primitives.
- Next.js 16: read `node_modules/next/dist/docs/` before coding (dependencies must be installed first).
- Slug rule matches the redirect route: `^[A-Za-z0-9_-]{1,64}$`. Target must be a valid `http:`/`https:` URL.
- No test runner exists; verification is lint, type-check/build, and a manual check.

## Approaches
- **A. Server Actions + Drizzle (chosen)**: Server Component page queries links; create/edit/delete are Server Actions that re-check the Clerk user, validate with zod, scope writes by `userId`, then revalidate `/dashboard`. Least surface area.
- B. REST route handlers + client fetching: extra endpoints to secure and manual refetching; only worthwhile for non-web clients.
- C. Client-side state with optimistic updates: more complexity than a small server-owned list needs.

## Design
- `app/dashboard/page.tsx`: keeps `auth.protect()`, reads `userId`, selects the user's links, renders a shadcn Table (short URL with copy, target, created date, row actions) plus a "New link" button.
- `app/dashboard/actions.ts` (`"use server"`): `createLink`, `updateLink`, `deleteLink`. Each calls `auth()`, rejects unauthenticated callers, validates with zod, and uses Drizzle queries with `and(eq(id), eq(userId))` for update/delete. Unique-violation on `slug` returns a field error ("already taken"); other errors are logged server-side and return a generic message.
- Reserved slugs (e.g. `dashboard`, `api`, `sign-in`, `sign-up`, `_next`) are rejected.
- Client components for the create/edit dialog form (shadcn Dialog, Input, Label, Button) and delete confirmation (shadcn AlertDialog), using `useActionState`.
- New dependency: `zod`. New shadcn components: table, dialog, alert-dialog, input, label (plus anything the CLI pulls in).

## Left to the builder
Exact component layout, copy text, date formatting, how the base short-URL origin is derived (request host vs. env var), and any minor shadcn composition details.
