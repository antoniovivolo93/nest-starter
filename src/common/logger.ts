import { LoggerService, Injectable, ConsoleLogger } from "@nestjs/common";
import { RequestContextService } from "./request-context.service";

@Injectable()
export class AppLogger implements LoggerService {
  private readonly logger = new ConsoleLogger("App");

  constructor(private readonly contextService: RequestContextService) {}

  private formatMessage(message: any) {
    const requestId = this.contextService.getRequestId();
    return requestId ? `[requestId=${requestId}] ${message}` : message;
  }

  log(message: any, ...optionalParams: any[]) {
    this.logger.log(this.formatMessage(message), ...optionalParams);
  }

  error(message: any, ...optionalParams: any[]) {
    this.logger.error(this.formatMessage(message), ...optionalParams);
  }

  warn(message: any, ...optionalParams: any[]) {
    this.logger.warn(this.formatMessage(message), ...optionalParams);
  }

  debug?(message: any, ...optionalParams: any[]) {
    this.logger.debug(this.formatMessage(message), ...optionalParams);
  }

  verbose?(message: any, ...optionalParams: any[]) {
    this.logger.verbose(this.formatMessage(message), ...optionalParams);
  }
}
