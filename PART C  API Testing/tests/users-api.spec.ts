import { expect, test } from "@playwright/test";
import { UserApi } from "../src/api/user.api";
import {
  createUserPayload,
  existingUserId,
  missingUserId,
  updateUserPayload,
  userPage
} from "../src/data/user.data";
import { RequestManager } from "../src/utils/requestManager";
import { startMockReqresServer } from "../src/utils/mockReqresServer";
import {
  assertCreateUserResponseSchema,
  assertUpdateUserResponseSchema,
  assertUserListResponseSchema
} from "../src/utils/userSchemaValidators";

test.describe("Users API tests", () => {
  let requestManager: RequestManager | undefined;
  let userApi: UserApi;
  let stopMockServer: (() => Promise<void>) | undefined;

  test.beforeAll(async () => {
    if (process.env.REQRES_API_KEY) {
      requestManager = await RequestManager.create();
    } else {
      const mockServer = await startMockReqresServer();
      stopMockServer = mockServer.stop;
      requestManager = await RequestManager.create({
        baseURL: mockServer.baseURL
      });
    }

    if (!requestManager) {
      throw new Error("Request manager did not initialize.");
    }

    userApi = new UserApi(requestManager.getContext());
  });

  test.afterAll(async () => {
    if (requestManager) {
      await requestManager.dispose();
    }

    if (stopMockServer) {
      await stopMockServer();
    }
  });

  test("GET users list", async () => {
    const response = await userApi.getUsers(userPage);
    expect(response.status()).toBe(200);
    expect(response.ok()).toBeTruthy();
    expect(response.headers()["content-type"]).toContain("application/json");

    const responseBody: unknown = await response.json();
    assertUserListResponseSchema(responseBody);

    expect(responseBody.page).toBe(userPage);
    expect(responseBody.data.length).toBeGreaterThan(0);
    expect(responseBody.total).toBeGreaterThanOrEqual(responseBody.data.length);

    for (const user of responseBody.data) {
      expect(user.email).toMatch(/^[^\s@]+@[^\s@]+\.[^\s@]+$/);
      expect(user.first_name.length).toBeGreaterThan(0);
      expect(user.last_name.length).toBeGreaterThan(0);
      expect(user.avatar).toContain("http");
    }
  });

  test("POST create user", async () => {
    const response = await userApi.createUser(createUserPayload);
    expect(response.status()).toBe(201);
    expect(response.ok()).toBeTruthy();
    expect(response.headers()["content-type"]).toContain("application/json");

    const responseBody: unknown = await response.json();
    assertCreateUserResponseSchema(responseBody);

    expect(responseBody.name).toBe(createUserPayload.name);
    expect(responseBody.job).toBe(createUserPayload.job);
    expect(responseBody.id.length).toBeGreaterThan(0);
  });

  test("PUT update user", async () => {
    const response = await userApi.updateUser(existingUserId, updateUserPayload);
    expect(response.status()).toBe(200);
    expect(response.ok()).toBeTruthy();
    expect(response.headers()["content-type"]).toContain("application/json");

    const responseBody: unknown = await response.json();
    assertUpdateUserResponseSchema(responseBody);

    expect(responseBody.name).toBe(updateUserPayload.name);
    expect(responseBody.job).toBe(updateUserPayload.job);
  });

  test("DELETE user", async () => {
    const response = await userApi.deleteUser(existingUserId);
    expect(response.status()).toBe(204);
    expect(response.ok()).toBeTruthy();

    const responseText = await response.text();
    expect(responseText).toBe("");
  });

  test("GET user not found returns 404", async () => {
    const response = await userApi.getUserById(missingUserId);
    expect(response.status()).toBe(404);
    expect(response.ok()).toBeFalsy();

    const contentType = response.headers()["content-type"];
    if (contentType) {
      expect(contentType).toContain("application/json");
      const responseBody: unknown = await response.json();
      expect(responseBody).toEqual({});
    }
  });
});
