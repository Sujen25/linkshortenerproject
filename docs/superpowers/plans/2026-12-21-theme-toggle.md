# Theme Toggle Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:executing-plans after approval.

**Goal:** Add a persistent light/dark theme toggle with system preference fallback to the public and dashboard interfaces.

**Architecture:** A small Client Component manages the `dark` class and local-storage preference. The root layout uses an early inline script to apply the saved/system theme before hydration, and each header renders the same shadcn icon button.

**Tech Stack:** Next.js App Router, React, TypeScript, Tailwind CSS 4, shadcn Button, Lucide icons.

**Spec:** `docs/superpowers/specs/2026-12-21-theme-toggle-design.md`

## Global Constraints
- Use shadcn UI components for UI elements.
- Preserve Clerk modal authentication behavior.
- Never expose credentials or raw database errors.
- Store only `light` or `dark` in local storage.

## Review Focus
- Initial load with no stored preference must use `prefers-color-scheme`.
- Initial load with a saved preference must override the system preference.
- Switching themes must update `<html>`, the toggle icon, and page colors.
- Light-mode pages must not retain fixed dark-only surface colors.
- Clerk modal UI must remain readable in both themes.

---

### Task 1: Add the theme controller

**Files:**
- Create: `components/theme-toggle.tsx`
- Modify: `app/layout.tsx`

**Interfaces:**
- Produces: `<ThemeToggle />`
- Storage key: `shortly-theme`
- Allowed values: `"light"` and `"dark"`

- [ ] **Step 1:** Create `ThemeToggle` as a Client Component using the shadcn `Button`, `Sun` and `Moon` icons, and an accessible `aria-label`.
- [ ] **Step 2:** Read `shortly-theme` in `useState`; fall back to `window.matchMedia("(prefers-color-scheme: dark)").matches`.
- [ ] **Step 3:** Toggle `document.documentElement.classList` between `dark` and `light`/remove `dark`, persist the choice, and update the icon.
- [ ] **Step 4:** Add an inline `beforeInteractive` script in `app/layout.tsx` that reads `shortly-theme` and applies `dark` only for a stored dark preference or system dark preference.
- [ ] **Step 5:** Remove the unconditional `dark` class from `<html>` and set `suppressHydrationWarning`.

### Task 2: Place the toggle in public and dashboard headers

**Files:**
- Modify: `app/page.tsx`
- Modify: `app/dashboard/page.tsx`

- [ ] **Step 1:** Import `ThemeToggle` into both page modules.
- [ ] **Step 2:** Add it beside the existing authentication or account controls in each header.
- [ ] **Step 3:** Use a ghost icon button appearance and keep mobile header spacing intact.

### Task 3: Make the interfaces theme-aware

**Files:**
- Modify: `app/page.tsx`
- Modify: `app/dashboard/page.tsx`
- Modify: `app/globals.css`

- [ ] **Step 1:** Replace fixed public/dashboard light-only backgrounds and text colors with shadcn theme tokens or `dark:` overrides that map to existing light and dark variables.
- [ ] **Step 2:** Set `:root` `color-scheme: light` and update `.dark { color-scheme: dark; }`.
- [ ] **Step 3:** Preserve the existing green accent and CTA colors while ensuring text and borders remain legible in both themes.

### Task 4: Align Clerk UI

**Files:**
- Modify: `app/layout.tsx`

- [ ] **Step 1:** Replace the hard-coded dark Clerk palette with light and dark palettes that can be re-applied when the theme changes.
- [ ] **Step 2:** Verify the Clerk provider is nested inside the root layout and remains usable in both themes.

### Task 5: Verify

**Files:** No additional files unless lint/build exposes a specific issue.

- [ ] **Step 1:** Run `npm run lint`.
- [ ] **Step 2:** Run `npm run build`.
- [ ] **Step 3:** Start `npm run dev` and verify saved preference, system fallback, public header toggle, and dashboard header toggle.
