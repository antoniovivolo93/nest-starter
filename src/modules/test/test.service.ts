import { Injectable, Logger } from "@nestjs/common";
import { TestDto } from "./test.dto";

@Injectable()
export class TestService {
  private readonly logger = new Logger(TestService.name);

  getTestData(): TestDto {
    this.logger.log("Returning test data");

    return {
      id: 1,
      message: "Hello from NestJS Boilerplate!",
      timestamp: new Date(),
      status: "success",
    };
  }
}
