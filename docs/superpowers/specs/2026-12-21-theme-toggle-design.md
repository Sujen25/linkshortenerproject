# Theme Toggle Design

## Intent
Add a persistent light/dark theme toggle to the public and dashboard screens.

## Goals
- Support light and dark themes across the app.
- Persist the user's explicit choice.
- Respect the system preference when no choice is stored.
- Avoid an obvious theme flash on initial load.
- Keep Clerk modal UI visually aligned with the selected theme.

## Non-goals
- Account-synchronized theme settings.
- A separate theme settings page.
- Additional theme modes or custom colors.

## Approaches
1. Use a shadcn/dropdown theme menu: flexible but heavier than this app needs.
2. Use a simple icon button toggle: direct, accessible, and appropriate for a binary choice.
3. Depend on a third-party theme package: unnecessary because this Tailwind app already defines shadcn theme variables.

The chosen approach is a simple shadcn `Button` icon toggle placed in the public and dashboard headers.

## Constraints
- Use shadcn UI primitives and existing Tailwind utilities.
- Apply the theme through the `dark` class on `<html>`.
- Store only a `light` or `dark` preference in local storage.
- Keep existing Clerk authentication behavior unchanged.

## Implementation
- Add a Client Component named `ThemeToggle` in `components/theme-toggle.tsx`.
- Initialize it from local storage, then the system preference.
- Install an early inline theme script in the root layout before hydration.
- Add the toggle to the public and dashboard headers.
- Replace fixed public/dashboard page colors with shadcn theme tokens or theme-aware Tailwind variants where the existing design requires it.
- Update Clerk provider variables dynamically enough that modal UI follows the selected theme.
