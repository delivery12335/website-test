import { sql } from "drizzle-orm";
import { index, integer, sqliteTable, text } from "drizzle-orm/sqlite-core";

export const analyticsEvents = sqliteTable(
  "analytics_events",
  {
    id: integer("id").primaryKey({ autoIncrement: true }),
    event: text("event").notNull(),
    path: text("path").notNull().default("/"),
    label: text("label"),
    sessionId: text("session_id"),
    referrer: text("referrer"),
    createdAt: text("created_at").notNull().default(sql`CURRENT_TIMESTAMP`),
  },
  (table) => [
    index("analytics_event_idx").on(table.event),
    index("analytics_created_at_idx").on(table.createdAt),
  ],
);

export const leads = sqliteTable(
  "leads",
  {
    id: integer("id").primaryKey({ autoIncrement: true }),
    name: text("name").notNull(),
    contact: text("contact").notNull(),
    role: text("role").notNull(),
    preferredTime: text("preferred_time"),
    source: text("source").notNull().default("website"),
    status: text("status").notNull().default("new"),
    notes: text("notes"),
    emailDelivered: integer("email_delivered").notNull().default(0),
    telegramDelivered: integer("telegram_delivered").notNull().default(0),
    createdAt: text("created_at").notNull().default(sql`CURRENT_TIMESTAMP`),
    updatedAt: text("updated_at").notNull().default(sql`CURRENT_TIMESTAMP`),
  },
  (table) => [
    index("leads_status_idx").on(table.status),
    index("leads_created_at_idx").on(table.createdAt),
  ],
);
