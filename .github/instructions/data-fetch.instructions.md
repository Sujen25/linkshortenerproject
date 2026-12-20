---
description: Read this file to understand how to fetch data in the project.

---
# Data Fetching Instructions
This document outlines the best pratices and guidelines for fetching data in out Next.js application. Adhering to these instructions will ensure consistency, performance, and maintainability across the codebase.

##1. Use Server Components for Data Fetching

In Next.js, ALWAYS using Server Components for data fetching. Never use Client Components for fetch data.

##2. Data Firching Methods

ALWAYS use the helper fucntions in the /data directory to fetch data. NEVER fetch data directly in the components.

ALL helper functions in the /data directory should use Drizzle ORM for database interactions.
