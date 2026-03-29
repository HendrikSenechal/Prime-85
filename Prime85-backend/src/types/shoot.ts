import type { Entity, ListResponse } from './common';
import type { Commission } from './commission';
import type { User } from './user';
import type { Client } from './client';

export interface Shoot extends Entity {
  id: number;
  start: Date;
  end: Date;
  details: string;
  status: string;
  commission: Pick<Commission, 'id' | 'name'> & {
    client?: Client;
  };
  user: Pick<User, 'id' | 'name' | 'email' | 'phone_number' | 'roles' | 'rate'>;
  calc?: {
    hoursWorked: number;
    earnings: number;
  };
}

export interface ShootCreateInput {
  id: number;
  start: Date;
  end: Date;
  details: string;
  status: string;
  commissionId: number;
  userId: number;
}

export interface ShootUpdateInput extends ShootCreateInput {}

// request types
export interface CreateShootRequest extends ShootUpdateInput {}
export interface UpdateShootRequest extends ShootCreateInput {}

// response types
export interface GetAllShootsResponse extends ListResponse<Shoot> {}
export interface GetShootByIdResponse extends Shoot {}
export interface CreateShootResponse extends GetShootByIdResponse {}
export interface UpdateShootResponse extends GetShootByIdResponse {}
