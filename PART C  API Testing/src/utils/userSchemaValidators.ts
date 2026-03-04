import {
  type CreateUserResponse,
  type Support,
  type UpdateUserResponse,
  type User,
  type UserListResponse,
} from '../types/user.types';

type JsonRecord = Record<string, unknown>;

function isJsonRecord(value: unknown): value is JsonRecord {
  return typeof value === 'object' && value !== null;
}

function assertStringField(record: JsonRecord, fieldName: string): string {
  const value = record[fieldName];
  if (typeof value !== 'string' || value.trim().length === 0) {
    throw new Error(`Expected "${fieldName}" to be a non-empty string.`);
  }

  return value;
}

function assertNumberField(record: JsonRecord, fieldName: string): number {
  const value = record[fieldName];
  if (typeof value !== 'number' || Number.isNaN(value)) {
    throw new Error(`Expected "${fieldName}" to be a valid number.`);
  }

  return value;
}

function assertIsoDate(value: string, fieldName: string): void {
  if (Number.isNaN(Date.parse(value))) {
    throw new Error(`Expected "${fieldName}" to be a valid ISO date string.`);
  }
}

function assertSupportSchema(value: unknown): asserts value is Support {
  if (!isJsonRecord(value)) {
    throw new Error('Expected "support" to be an object.');
  }

  if ('url' in value && value.url !== undefined) {
    assertStringField(value, 'url');
  }

  if ('text' in value && value.text !== undefined) {
    assertStringField(value, 'text');
  }
}

export function assertUserSchema(value: unknown): asserts value is User {
  if (!isJsonRecord(value)) {
    throw new Error('Expected user item to be an object.');
  }

  const id = assertNumberField(value, 'id');
  if (!Number.isInteger(id) || id <= 0) {
    throw new Error('Expected "id" to be a positive integer.');
  }

  const email = assertStringField(value, 'email');
  if (!email.includes('@')) {
    throw new Error('Expected "email" to include "@".');
  }

  assertStringField(value, 'first_name');
  assertStringField(value, 'last_name');
  assertStringField(value, 'avatar');
}

export function assertUserListResponseSchema(value: unknown): asserts value is UserListResponse {
  if (!isJsonRecord(value)) {
    throw new Error('Expected response body to be an object.');
  }

  assertNumberField(value, 'page');
  assertNumberField(value, 'per_page');
  assertNumberField(value, 'total');
  assertNumberField(value, 'total_pages');

  const users = value.data;
  if (!Array.isArray(users)) {
    throw new Error('Expected "data" to be an array.');
  }

  for (const user of users) {
    assertUserSchema(user);
  }

  if ('support' in value && value.support !== undefined) {
    assertSupportSchema(value.support);
  }
}

export function assertCreateUserResponseSchema(value: unknown): asserts value is CreateUserResponse {
  if (!isJsonRecord(value)) {
    throw new Error('Expected create-user response body to be an object.');
  }

  assertStringField(value, 'name');
  assertStringField(value, 'job');
  assertStringField(value, 'id');

  const createdAt = assertStringField(value, 'createdAt');
  assertIsoDate(createdAt, 'createdAt');
}

export function assertUpdateUserResponseSchema(value: unknown): asserts value is UpdateUserResponse {
  if (!isJsonRecord(value)) {
    throw new Error('Expected update-user response body to be an object.');
  }

  assertStringField(value, 'name');
  assertStringField(value, 'job');

  const updatedAt = assertStringField(value, 'updatedAt');
  assertIsoDate(updatedAt, 'updatedAt');
}
