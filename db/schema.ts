import {
  index,
  pgTable,
  serial,
  text,
  timestamp,
  uniqueIndex,
} from 'drizzle-orm/pg-core';

export const links = pgTable(
  'links',
  {
    id: serial('id').primaryKey(),
    userId: text('user_id').notNull(),
    code: text('code').notNull(),
    targetUrl: text('target_url').notNull(),
    createdAt: timestamp('created_at', { withTimezone: true }).defaultNow().notNull(),
  },
  (table) => [
    uniqueIndex('links_code_unique').on(table.code),
    index('links_user_id_idx').on(table.userId),
  ],
);
