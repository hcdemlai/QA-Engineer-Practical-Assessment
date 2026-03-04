import { APIRequestContext, APIResponse } from "@playwright/test";
import {
  CreateUserRequest,
  UpdateUserRequest
} from "../types/user.types";

export class UserApi {
  constructor(private readonly requestContext: APIRequestContext) {}

  async getUsers(page: number): Promise<APIResponse> {
    return this.requestContext.get("users", {
      params: { page }
    });
  }

  async getUserById(userId: number): Promise<APIResponse> {
    return this.requestContext.get(`users/${userId}`);
  }

  async createUser(payload: CreateUserRequest): Promise<APIResponse> {
    return this.requestContext.post("users", {
      data: payload
    });
  }

  async updateUser(
    userId: number,
    payload: UpdateUserRequest
  ): Promise<APIResponse> {
    return this.requestContext.put(`users/${userId}`, {
      data: payload
    });
  }

  async deleteUser(userId: number): Promise<APIResponse> {
    return this.requestContext.delete(`users/${userId}`);
  }
}
