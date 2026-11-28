# shadcn UI

- Use shadcn UI components for every UI element. Do not create custom components or reimplement shadcn primitives.
- Add missing components through the shadcn CLI in `components/ui/` and keep the generated files and aliases from `components.json`.
- Compose shadcn components to build a page or feature; do not create wrapper components that replace or duplicate shadcn primitives.
- Use existing shadcn variants and Tailwind utilities for layout and spacing. Do not add hand-written button, input, dialog, card, menu, or similar primitive styles.
- Preserve shadcn accessibility behavior, keyboard interactions, labels, and focus states. Do not bypass primitive props or replace primitives with plain HTML equivalents.
