import type { Entity, ListResponse } from './common';
import type { Commission } from './commission';

//Types definieren voor: request body, query parameters, parameters en response body
//export type CommissionCreateInput = Omit<'id'>

export interface Client extends Entity {
  id: number;
  name: string;
  email: string;
  phone_number: string;
  address: string;
  vat_number: string;
}

export interface ClientById extends Client {
  commissions: Array<
    Pick<Commission, 'id' | 'name' | 'type' | 'location' | 'description'>
  >;
}

// input types
export interface ClientCreateInput {
  name: string;
  email: string;
  phone_number: string;
  address: string;
  vat_number: string;
}

export interface ClientUpdateInput extends ClientCreateInput {}

// request types
export interface CreateClientRequest extends ClientUpdateInput {}
export interface UpdateClientRequest extends ClientCreateInput {}

// response types
export interface GetAllClientsResponse extends ListResponse<Client> {}
export interface GetClientByIdResponse extends Client {}
export interface CreateClientResponse extends GetClientByIdResponse {}
export interface UpdateClientResponse extends GetClientByIdResponse {}
