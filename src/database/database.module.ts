import { Global, Module } from "@nestjs/common";
import { DatabaseService } from "./db";

@Global()
@Module({
  providers: [DatabaseService],
  exports: [DatabaseService],
})
export class DatabaseModule {}
