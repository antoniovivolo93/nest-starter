import { Injectable, NestMiddleware } from "@nestjs/common";
import { Request, Response, NextFunction } from "express";
import { v4 as uuidv4 } from "uuid";
import { RequestContextService } from "../request-context.service";

@Injectable()
export class RequestIdMiddleware implements NestMiddleware {
  constructor(private readonly contextService: RequestContextService) {}

  use(req: Request, res: Response, next: NextFunction) {
    const requestId = req.headers["x-request-id"]?.toString() || uuidv4();
    // Store the requestId in the AsyncLocalStorage context for this request
    this.contextService.run({ requestId }, () => next());
  }
}
