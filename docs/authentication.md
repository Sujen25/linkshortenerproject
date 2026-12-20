---
description: Read this file before implementing or modifying authentication in the project.
---

# Clerk Authentication

- Clerk is the app's only authentication provider and system. Do not add independent auth providers, credential flows, or session mechanisms; handle authentication through Clerk.
- Protect `/dashboard` so only authenticated users can access it. Enforce the check at the route boundary; do not rely on middleware alone.
- Redirect authenticated users who visit `/` to `/dashboard`.
- All sign-in and sign-up entry points must open Clerk's modal UI, including flows reached from protected routes. Do not render standalone sign-in or sign-up pages.
