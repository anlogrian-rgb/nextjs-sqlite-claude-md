// Contoh: sesuai aturan CLAUDE.md §3 — snake_case, id ULID, timestamps.
import { sqliteTable, text, integer } from 'drizzle-orm/sqlite-core';

export const user = sqliteTable('user', {
  id: text('id').primaryKey(),            // ULID
  email: text('email').notNull().unique(),
  createdAt: integer('created_at').notNull(),
  updatedAt: integer('updated_at').notNull(),
});
