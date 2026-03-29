import type { Entity, ListResponse } from './common';
import type { Client } from './client';
import type { Shoot } from './shoot';
import type { User } from './user';

export interface Commission extends Entity {
  id: number;
  name: string;
  description: string;
  type: string;
  location: string;

  // only the client fields you actually use in the UI
  client: Pick<Client, 'id' | 'name' | 'email' | 'phone_number' | 'address'>;
}

export interface CommissionById extends Commission {
  shoots: Array<
    Pick<Shoot, 'id' | 'start' | 'end' | 'details' | 'status'> & {
      user?: Pick<User, 'id' | 'name' | 'email' | 'phone_number' | 'roles' | 'rate'>;
      calc?: { hoursWorked: number; earnings: number };
    }
  >;
}

//export type CommissionCreateInput = Omit<'id'>
export interface CommissionCreateInput {
  id: number;
  name: string;
  description: string;
  type: string;
  location: string;
  clientId: number;
}
export interface CommissionUpdateInput extends CommissionCreateInput {}

// request types
export interface CreateCommissionRequest extends CommissionUpdateInput {}
export interface UpdateCommissionRequest extends CommissionCreateInput {}

// response types
export interface GetAllCommissionsResponse extends ListResponse<Commission> {}
export interface GetCommissionByIdResponse extends Commission {}
export interface CreateCommissionResponse extends GetCommissionByIdResponse {}
export interface UpdateCommissionResponse extends GetCommissionByIdResponse {}
