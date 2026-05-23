/// <reference types="node" />
import { defineConfig } from "drizzle-kit";

const connectionString = `postgresql://${process.env.DB_USER || "root"}:${process.env.DB_PASSWORD || "root"}@${process.env.DB_HOST || "localhost"}:${process.env.DB_PORT || 5432}/${process.env.DB_NAME}`;

export default defineConfig({
  dialect: "postgresql",
  schema: "./src/database/schema.ts",
  out: "./src/database/migrations",
  dbCredentials: {
    url: connectionString,
  },
});
