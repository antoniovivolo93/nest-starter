import { Controller, Get, Logger } from "@nestjs/common";
import { TestService } from "./test.service";
import { TestDto } from "./test.dto";
import { ApiTags, ApiOkResponse } from "@nestjs/swagger";

@ApiTags("Test")
@Controller("test")
export class TestController {
  private readonly logger = new Logger(TestController.name);
  constructor(private readonly testService: TestService) {}

  @Get()
  @ApiOkResponse({ type: TestDto, description: "Mock test data" })
  getTest(): TestDto {
    this.logger.log("Fetching test data");
    return this.testService.getTestData();
  }
}
