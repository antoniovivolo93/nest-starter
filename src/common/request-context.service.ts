import { Injectable } from "@nestjs/common";
import { AsyncLocalStorage } from "async_hooks";

export interface RequestContext {
  requestId: string;
}

@Injectable()
export class RequestContextService {
  private readonly als = new AsyncLocalStorage<RequestContext>();

  run(context: RequestContext, callback: (...args: any[]) => void) {
    this.als.run(context, callback);
  }

  getRequestId(): string | undefined {
    return this.als.getStore()?.requestId;
  }
}
