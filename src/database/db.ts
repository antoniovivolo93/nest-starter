import {
  Injectable,
  Logger,
  OnModuleInit,
  OnModuleDestroy,
} from "@nestjs/common";
import { drizzle } from "drizzle-orm/node-postgres";
import { Pool } from "pg";
import * as schema from "./schema";

@Injectable()
export class DatabaseService implements OnModuleInit, OnModuleDestroy {
  private logger = new Logger(DatabaseService.name);
  private pool: Pool;
  private db: ReturnType<typeof drizzle>;

  async onModuleInit() {
    await this.connect();
  }

  async onModuleDestroy() {
    await this.disconnect();
  }

  private async connect() {
    try {
      const connectionString = `postgresql://${process.env.DB_USER || "root"}:${process.env.DB_PASSWORD || "root"}@${process.env.DB_HOST || "localhost"}:${process.env.DB_PORT || 5432}/${process.env.DB_NAME}`;

      this.pool = new Pool({
        connectionString,
      });

      this.db = drizzle(this.pool, { schema });
      this.logger.log("Database connected successfully");
    } catch (error) {
      const message = error instanceof Error ? error.message : String(error);
      this.logger.error(`Failed to connect to database: ${message}`);
      throw error;
    }
  }

  private async disconnect() {
    if (this.pool) {
      try {
        await this.pool.end();
        this.logger.log("Database connection closed");
      } catch (error) {
        const message = error instanceof Error ? error.message : String(error);
        this.logger.error(`Failed to close database connection: ${message}`);
      }
    }
  }

  getDatabase() {
    if (!this.db) {
      const errorMsg = "Database not initialized";
      this.logger.error(errorMsg);
      throw new Error(errorMsg);
    }
    return this.db;
  }
}
