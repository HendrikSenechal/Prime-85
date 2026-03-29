import type { Entity, ListResponse } from './common';
import type { Prisma } from '@prisma/client';

export interface UserEarnings extends Entity {
  id: number;
  name: string;
  pastEarnings: number;
  futureEarnings: number;
  paidIncome: number;
  unpaidIncome: number;
};

export interface User extends Entity {
  name: string;
  email: string;
  phone_number: string;
  roles: Prisma.JsonValue;
  rate: number;
}

export interface PublicUser extends Pick<User, 'id' | 'name' | 'email' | 'phone_number' | 'rate'> {}

export interface UserCreateInput {
  name: string;
  email: string;
  password: string;
  phone_number: string;
  rate: number;
}

export interface loginRequest {
  email: string;
  password: string;
}

export interface loginResponse {
  token: string;
}
 
export interface GetUserRequest {
  id: number | 'me';
}

export interface UserUpdateInput extends Pick<UserCreateInput, 'name' | 'email' | 'phone_number' | 'rate'> {}

// request types
export interface CreateUserRequest extends UserUpdateInput {
  name: string;
  email: string;
  password: string;
  phone_number: string;
  rate: number;
}
export interface UpdateUserRequest extends Pick<CreateUserRequest, 'name' | 'email' | 'phone_number' | 'rate'> {}

// response types
export interface GetAllUsersResponse extends ListResponse<PublicUser> {}
export interface GetUserByIdResponse extends PublicUser {}
export interface CreateUserResponse extends GetUserByIdResponse {}
export interface UpdateUserResponse extends GetUserByIdResponse {}
