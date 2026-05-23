import {
  Module,
  MiddlewareConsumer,
  NestModule,
  RequestMethod,
} from "@nestjs/common";
import { TestModule } from "./modules/test/test.module";
import { DatabaseModule } from "./database/database.module";
import { ClientModule } from "./modules/client/client.module";
import { RequestContextService } from "./common/request-context.service";
import { RequestIdMiddleware } from "./common/middleware/request-id.middleware";
import { AppLogger } from "./common/logger";

@Module({
  imports: [DatabaseModule, TestModule, ClientModule],
  providers: [RequestContextService, AppLogger],
})
export class AppModule implements NestModule {
  configure(consumer: MiddlewareConsumer) {
    consumer
      .apply(RequestIdMiddleware)
      .forRoutes({ path: "*path", method: RequestMethod.ALL });
  }
}
