---
description: Use when implementing or changing data mutations, server actions, or database write helpers.
---

# Data Mutations

- Perform all data mutations through Next.js Server Actions. Call actions from Client Components.
- Put each action in an `actions.ts` file colocated with the component that calls it.
- Give action inputs explicit TypeScript types. Do not use the `FormData` type.
- Do not throw errors from Server Actions; return a typed object with either a `success` or `error` property.
- Validate all action inputs with Zod before using them.
- Authenticate the user with Clerk before calling any database helper. Scope user-owned operations to the authenticated user.
- Put database operations in helper functions under `/data`; actions must call these helpers and must not run Drizzle queries directly.