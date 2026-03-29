// src/rest/health.ts
import Router from '@koa/router';
import type { Context } from 'koa';
import * as clientService from '../service/client';
import * as commissionService from '../service/commission';
import type {
  GetAllClientsResponse,
  GetClientByIdResponse, CreateClientRequest,
  CreateClientResponse} from '../types/client';
import type {
  UpdateClientRequest,
  UpdateClientResponse,
} from '../types/client';
import type { IdParams } from '../types/common';
import type { KoaContext, KoaRouter, Prime85Context, Prime85State } from '../types/koa';
import Joi from 'joi';
import validate from '../core/validation';
import { requireAuthentication } from '../core/auth';

/**
 * 
 * @param ctx 
 */
const getAllClients = async (ctx: KoaContext<GetAllClientsResponse>) => {
  const clients = await clientService.getAll();
  ctx.body ={ items: clients };
};
getAllClients.validationScheme = null;

//get client by id
const getClientById = async (ctx: KoaContext<GetClientByIdResponse, IdParams>) => {
  ctx.body = await clientService.getById(ctx.params.id);
};
getClientById.validationScheme = {
  params: {
    id: Joi.number().integer().positive(),
  },
};

//post client
const createClient = async (ctx: KoaContext<CreateClientResponse, void, CreateClientRequest>) => {
  const newClient = await clientService.create(ctx.request.body!);
  ctx.body = newClient;
};
createClient.validationScheme = {
  body: {
    name: Joi.string(),
    email: Joi.string().email(),
    phone_number: Joi.string(),
    address: Joi.string(),
    vat_number: Joi.string(),
  },
};

//update client
const updateClient = async (ctx: KoaContext<UpdateClientResponse, IdParams, UpdateClientRequest>) => {
  const updatedClient = await clientService.updateById(ctx.params.id, ctx.request.body!);
  ctx.body = updatedClient;
};
updateClient.validationScheme = {
  params: {
    id: Joi.number().integer().positive(),
  }, body: {
    name: Joi.string(),
    email: Joi.string().email(),
    phone_number: Joi.string(),
    address: Joi.string(),
    vat_number: Joi.string(),
  },
};

//delete client
const deleteClient = async (ctx: KoaContext<void, IdParams>) => {
  await clientService.deleteById(ctx.params.id);
  ctx.status = 204;
};
deleteClient.validationScheme = {
  params: {
    id: Joi.number().integer().positive(),
  },
};

//TODO types, validation
const getCommissionsByClientId = async (ctx: Context) => {
  const commissions = commissionService.getCommissionsByClientId(
    Number(ctx.params.id),
  );
  ctx.body = {
    items: commissions,
  };
};

export default (parent: KoaRouter) => {
  const router = new Router<Prime85State, Prime85Context>({ prefix: '/clients' });

  router.get('/', requireAuthentication, validate(getAllClients.validationScheme), getAllClients);
  router.get('/:id', requireAuthentication, validate(getClientById.validationScheme), getClientById);
  router.post('/', requireAuthentication, validate(createClient.validationScheme), createClient);
  router.put('/:id', requireAuthentication, validate(updateClient.validationScheme), updateClient);
  router.delete('/:id', requireAuthentication, validate(deleteClient.validationScheme), deleteClient);
  router.get('/:id/commissions', requireAuthentication, getCommissionsByClientId);
  parent.use(router.routes()).use(router.allowedMethods());

};
