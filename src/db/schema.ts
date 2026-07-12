import { pgTable, integer, varchar, text, timestamp } from "drizzle-orm/pg-core";

export const postsTable = pgTable("posts", {
  id: integer().primaryKey().generatedAlwaysAsIdentity(),
  title: varchar({ length: 255 }).notNull(),
  content: text().notNull(),
  author: varchar({ length: 120 }).notNull().default("Anonymous"),
  createdAt: timestamp("created_at").notNull().defaultNow(),
});

export type Post = typeof postsTable.$inferSelect;
