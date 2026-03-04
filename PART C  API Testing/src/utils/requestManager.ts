import { APIRequestContext, request } from "@playwright/test";

interface RequestManagerOptions {
  baseURL?: string;
  apiKey?: string;
}

export class RequestManager {
  private constructor(private readonly requestContext: APIRequestContext) {}

  static async create(options?: RequestManagerOptions): Promise<RequestManager> {
    const baseURL = options?.baseURL ?? "https://reqres.in/api/";
    const apiKey = options?.apiKey ?? process.env.REQRES_API_KEY;
    const extraHTTPHeaders = apiKey
      ? { "x-api-key": apiKey }
      : undefined;

    const context = await request.newContext({
      baseURL,
      extraHTTPHeaders
    });

    return new RequestManager(context);
  }

  getContext(): APIRequestContext {
    return this.requestContext;
  }

  async dispose(): Promise<void> {
    await this.requestContext.dispose();
  }
}
