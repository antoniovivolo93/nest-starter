import { Inject } from "@nestjs/common";
import { DatabaseService } from "./db";

/**
 * Decorator per iniettare il DatabaseService
 * Uso: @InjectDatabase() private db: ReturnType<DatabaseService['getDatabase']>
 */
export function InjectDatabase() {
  return Inject(DatabaseService);
}
