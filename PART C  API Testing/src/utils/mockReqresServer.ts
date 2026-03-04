import { IncomingMessage, ServerResponse, createServer } from "http";
import { AddressInfo } from "net";

interface MockServerInstance {
  baseURL: string;
  stop: () => Promise<void>;
}

interface UserRecord {
  id: number;
  email: string;
  first_name: string;
  last_name: string;
  avatar: string;
}

const usersPageTwo: UserRecord[] = [
  {
    id: 7,
    email: "michael.lawson@reqres.in",
    first_name: "Michael",
    last_name: "Lawson",
    avatar: "https://reqres.in/img/faces/7-image.jpg"
  },
  {
    id: 8,
    email: "lindsay.ferguson@reqres.in",
    first_name: "Lindsay",
    last_name: "Ferguson",
    avatar: "https://reqres.in/img/faces/8-image.jpg"
  }
];

async function readRequestBody(req: IncomingMessage): Promise<string> {
  const chunks: Buffer[] = [];
  for await (const chunk of req) {
    chunks.push(Buffer.isBuffer(chunk) ? chunk : Buffer.from(chunk));
  }

  return Buffer.concat(chunks).toString("utf-8");
}

function sendJson(
  res: ServerResponse,
  statusCode: number,
  body: Record<string, unknown>
): void {
  const bodyString = JSON.stringify(body);
  res.statusCode = statusCode;
  res.setHeader("Content-Type", "application/json; charset=utf-8");
  res.end(bodyString);
}

export async function startMockReqresServer(): Promise<MockServerInstance> {
  const server = createServer(async (req, res) => {
    const requestUrl = new URL(req.url ?? "/", "http://localhost");
    const method = req.method ?? "GET";
    const pathName = requestUrl.pathname;

    if (method === "GET" && pathName === "/api/users") {
      const page = Number(requestUrl.searchParams.get("page") ?? "1");

      if (page === 2) {
        sendJson(res, 200, {
          page: 2,
          per_page: 6,
          total: 12,
          total_pages: 2,
          data: usersPageTwo
        });
        return;
      }

      sendJson(res, 200, {
        page,
        per_page: 0,
        total: 0,
        total_pages: 0,
        data: []
      });
      return;
    }

    if (method === "GET" && pathName === "/api/users/23") {
      sendJson(res, 404, {});
      return;
    }

    if (method === "POST" && pathName === "/api/users") {
      const rawBody = await readRequestBody(req);
      const payload = rawBody ? JSON.parse(rawBody) : {};

      sendJson(res, 201, {
        ...payload,
        id: Date.now().toString(),
        createdAt: new Date().toISOString()
      });
      return;
    }

    if (method === "PUT" && pathName === "/api/users/2") {
      const rawBody = await readRequestBody(req);
      const payload = rawBody ? JSON.parse(rawBody) : {};

      sendJson(res, 200, {
        ...payload,
        updatedAt: new Date().toISOString()
      });
      return;
    }

    if (method === "DELETE" && pathName === "/api/users/2") {
      res.statusCode = 204;
      res.end();
      return;
    }

    sendJson(res, 404, { error: "not_found" });
  });

  await new Promise<void>((resolve) => {
    server.listen(0, "127.0.0.1", () => resolve());
  });

  const address = server.address() as AddressInfo;

  return {
    baseURL: `http://127.0.0.1:${address.port}/api/`,
    stop: async () => {
      await new Promise<void>((resolve, reject) => {
        server.close((error) => {
          if (error) {
            reject(error);
            return;
          }

          resolve();
        });
      });
    }
  };
}
