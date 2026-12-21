# Dashboard Link Management Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** `/dashboard` lists the signed-in user's links and supports creating, editing and deleting them with user-chosen slugs.

**Architecture:** Server Component page queries `links` scoped by Clerk `userId`. Create/update/delete are Server Actions that re-authenticate, validate with zod, scope writes by `userId`, and `revalidatePath("/dashboard")`. Client components host shadcn dialogs and use `useActionState`.

**Tech Stack:** Next.js 16.4.6 (App Router), Clerk (`@clerk/nextjs/server` `auth()`), Drizzle (`@/lib/drizzle` default export `db`, `links` from `@/db/schema`), shadcn (base-nova, `components/ui/`), zod, Tailwind 4.

**Spec:** `docs/superpowers/specs/2026-12-21-dashboard-link-management-design.md`

## Global Constraints

- Read `docs/shadcn-ui.md` and `docs/clerk-authentication.md` rules: every UI element is a shadcn component added via `npx shadcn@latest add <name>`; no custom primitives or plain-HTML replacements for primitives; auth enforced at the route (`auth.protect()` stays in `app/dashboard/page.tsx`).
- Slug pattern `^[A-Za-z0-9_-]{1,64}$` (same as `app/[slug]/route.ts`); target must be a valid `http:`/`https:` URL.
- Reserved slugs rejected (case-insensitive): `dashboard`, `api`, `sign-in`, `sign-up`, `_next`.
- Never return raw DB errors to the client; log server-side with `console.error`.
- Do not modify `db/schema.ts`, `app/[slug]/route.ts`, or `drizzle/`.
- Next.js docs consulted: `node_modules/next/dist/docs/01-app/02-guides/forms.md` and `server-actions.md` (actions are POST entry points: authenticate, validate, return only UI-shaped data).
- No test runner exists; verification is `npx tsc --noEmit`, `npm run lint`, `npm run build`.

## Review Focus

- Update/delete with an `id` owned by another user: must change nothing and report "not found".
- Slug differing only by case from a reserved word (`Dashboard`): rejected.
- Slug already taken (including by another user): field error; re-saving a link with its unchanged slug: success.
- Target URLs like `javascript:alert(1)`, `ftp://x`, empty or whitespace-only: rejected; surrounding whitespace in slug/URL trimmed.
- Unauthenticated action call: returns an error, no DB access.

---

### Task 1: Dependencies, shadcn components, validation schema

**Files:**
- Modify: `package.json`, `package-lock.json` (via npm)
- Create (via shadcn CLI): `components/ui/table.tsx`, `dialog.tsx`, `alert-dialog.tsx`, `input.tsx`, `label.tsx` (and any the CLI adds)
- Create: `lib/link-validation.ts`

**Interfaces:**
- Produces: `RESERVED_SLUGS: readonly string[]`; `linkInputSchema` (zod object `{ slug: string, targetUrl: string }`, both trimmed; slug matches the pattern and is not reserved case-insensitively; `targetUrl` parses with `new URL` and protocol is `http:` or `https:`); `type LinkInput = z.infer<typeof linkInputSchema>`.

- [ ] **Step 1:** `npm install zod`; then `npx shadcn@latest add table dialog alert-dialog input label` (keep existing config; do not overwrite `button.tsx` unless the CLI requires it, and if so confirm the diff is style-neutral).
- [ ] **Step 2:** Implement `lib/link-validation.ts` with the interface above. Error messages: slug → "Slug must be 1-64 letters, numbers, - or _", reserved → "That slug is reserved", URL → "Enter a valid http or https URL".
- [ ] **Step 3:** Verify with a throwaway script run via `npx tsx` (not committed) asserting `linkInputSchema.safeParse` rejects `{slug:"Dashboard"}`, `{slug:"a b"}`, `{targetUrl:"javascript:alert(1)"}`, `{targetUrl:"ftp://x.com"}`, `{targetUrl:"   "}` and accepts `{slug:" my-link ",targetUrl:" https://example.com/x "}` returning trimmed values. Expected: all assertions pass.
- [ ] **Step 4:** `npx tsc --noEmit` → no errors. Commit: `feat: add zod validation and shadcn components for links`.

### Task 2: Server Actions

**Files:**
- Create: `app/dashboard/actions.ts` (`"use server"`)

**Interfaces:**
- Consumes: `linkInputSchema` from `@/lib/link-validation`; `auth` from `@clerk/nextjs/server`; `db` from `@/lib/drizzle`; `links` from `@/db/schema`.
- Produces:
  - `type LinkFormState = { ok: boolean; message?: string; errors?: { slug?: string[]; targetUrl?: string[] } } | undefined`
  - `createLink(prev: LinkFormState, formData: FormData): Promise<LinkFormState>` (fields `slug`, `targetUrl`)
  - `updateLink(id: string, prev: LinkFormState, formData: FormData): Promise<LinkFormState>` (bound with `id` on the client)
  - `deleteLink(id: string): Promise<{ ok: boolean; message?: string }>`

- [ ] **Step 1:** Each action calls `auth()`; no `userId` → `{ ok: false, message: "You must be signed in" }`. Parse with `linkInputSchema.safeParse`, returning `errors` from the flattened field errors. Validate `id` as a UUID; invalid → "Link not found".
- [ ] **Step 2:** Create inserts `{ slug, targetUrl, userId }`. Update uses `.update(links).set({ slug, targetUrl }).where(and(eq(links.id, id), eq(links.userId, userId))).returning({ id: links.id })` and reports "Link not found" if no row. Delete mirrors with `.delete(...)`. All call `revalidatePath("/dashboard")` on success.
- [ ] **Step 3:** Map Postgres unique violation (SQLSTATE `23505`; with Drizzle 1.0 RC check both `error.code` and `error.cause?.code`) to `errors.slug = ["That slug is already taken"]`; any other error → `console.error` plus `message: "Something went wrong. Please try again."`.
- [ ] **Step 4:** `npx tsc --noEmit` and `npm run lint` pass. Commit: `feat: add link server actions`.

### Task 3: Dashboard UI

**Files:**
- Modify: `app/dashboard/page.tsx`
- Create: `app/dashboard/link-form-dialog.tsx` (client; props `{ link?: { id: string; slug: string; targetUrl: string } }`; create or edit dialog using shadcn Dialog/Input/Label/Button, `useActionState`, inline field errors, `aria-live` message, closes on `state.ok`)
- Create: `app/dashboard/delete-link-dialog.tsx` (client; props `{ id: string; slug: string }`; shadcn AlertDialog calling `deleteLink`, shows error message on failure)
- Create: `app/dashboard/copy-button.tsx` (client; props `{ text: string }`; shadcn Button using `navigator.clipboard.writeText`)

**Interfaces:**
- Consumes: Task 2 actions and `LinkFormState`.

- [ ] **Step 1:** In `page.tsx`, keep `auth.protect()` and the `UserButton` header; read `userId` from `auth()`; select `id, slug, targetUrl, createdAt` from `links` where `eq(links.userId, userId)` ordered by `desc(links.createdAt)`. Derive origin from `headers()` (`x-forwarded-proto`, falling back to `http` for localhost else `https`, plus `host`) to display `origin/slug`.
- [ ] **Step 2:** Render a shadcn Table (columns: Short link + copy, Destination (truncated, linked with `rel="noopener noreferrer"`), Created, Actions (edit/delete)) and the "New link" dialog trigger; when there are no links, render an empty state prompting the first link.
- [ ] **Step 3:** Implement the three client components per the interfaces.
- [ ] **Step 4:** `npx tsc --noEmit`, `npm run lint`, `npm run build` pass. Commit: `feat: build dashboard link management UI`.

### Task 4: Verification

- [ ] **Step 1:** If `.env.local` with `DATABASE_URL` and Clerk keys is available, run `npm run dev` and manually exercise: create (valid, duplicate slug, reserved slug, bad URL), edit (change slug/target, save unchanged), delete, copy, `/<slug>` redirect, and that a second account cannot see the first's links. If env is unavailable, say so explicitly and rely on tsc/lint/build.
- [ ] **Step 2:** Report results; do not claim runtime behavior that was not exercised.
