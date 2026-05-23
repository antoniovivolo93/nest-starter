import {
  pgTable,
  serial,
  varchar,
  timestamp,
  jsonb,
} from "drizzle-orm/pg-core";
import { sql } from "drizzle-orm";

export const clients = pgTable("client", {
  id: serial("id").primaryKey(),
  name: varchar("name", { length: 255 }).notNull(),
  config: jsonb("config")
    .default(sql`'{}'::jsonb`)
    .notNull(),
  createdAt: timestamp("created_at")
    .default(sql`CURRENT_TIMESTAMP`)
    .notNull(),
  createdAtaa: timestamp("pene")
    .default(sql`CURRENT_TIMESTAMP`)
    .notNull(),
  updatedAt: timestamp("updated_at")
    .default(sql`CURRENT_TIMESTAMP`)
    .notNull(),
});

export const apps = clients;
