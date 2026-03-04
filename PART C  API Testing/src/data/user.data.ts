import { CreateUserRequest, UpdateUserRequest } from "../types/user.types";

export const userPage = 2;
export const existingUserId = 2;
export const missingUserId = 23;

export const createUserPayload: CreateUserRequest = {
  name: "John",
  job: "leader"
};

export const updateUserPayload: UpdateUserRequest = {
  name: "John",
  job: "zion resident"
};
