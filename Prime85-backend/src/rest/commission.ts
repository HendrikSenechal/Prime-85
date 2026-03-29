// src/rest/health.ts
import Router from '@koa/router';
import * as commissionService from '../service/commission';
import type {
  GetAllCommissionsResponse,
  GetCommissionByIdResponse, CreateCommissionRequest,
  CreateCommissionResponse} from '../types/commission';
import type {
  UpdateCommissionRequest,
  UpdateCommissionResponse,
} from '../types/commission';
import type { IdParams } from '../types/common';
import type { KoaContext, KoaRouter, Prime85Context, Prime85State } from '../types/koa';
import Joi from 'joi';
import validate from '../core/validation';
import { requireAuthentication } from '../core/auth';
//import { requireAuthentication } from '../core/auth';

//get all commissions
const getAllCommissions = async (ctx: KoaContext<GetAllCommissionsResponse>) => {
  const commissions = await commissionService.getAll();
  ctx.body ={ items: commissions };
};
getAllCommissions.validationScheme = null;

//get commission by id
const getCommissionById = async (ctx: KoaContext<GetCommissionByIdResponse, IdParams>) => {
  ctx.body = await commissionService.getById(ctx.params.id);
};
getCommissionById.validationScheme = {
  params: {
    id: Joi.number().integer().positive(),
  },
};

//post commission
const createCommission = async (ctx: KoaContext<CreateCommissionResponse, void, CreateCommissionRequest>) => {
  const newCommission = await commissionService.create(ctx.request.body!);
  ctx.status = 201;
  ctx.body = newCommission;
};
createCommission.validationScheme = {
  body: {
    name: Joi.string(),
    description: Joi.string(),
    type: Joi.string(),
    location: Joi.string(),
    clientId: Joi.number().integer().positive(),
  },
};

//update commission
const updateCommission = async (ctx: KoaContext<UpdateCommissionResponse, IdParams, UpdateCommissionRequest>) => {
  const updatedCommission = await commissionService.updateById(ctx.params.id, ctx.request.body!);
  ctx.body = updatedCommission;
};
updateCommission.validationScheme = {
  params: {
    id: Joi.number().integer().positive(),
  }, body: {
    name: Joi.string(),
    description: Joi.string(),
    type: Joi.string(),
    location: Joi.string(),
    clientId: Joi.number().integer().positive(),
  },
};

//delete commission
const deleteCommission = async (ctx: KoaContext<void, IdParams>) => {
  await commissionService.deleteById(ctx.params.id);
  ctx.status = 204;
};
deleteCommission.validationScheme = {
  params: {
    id: Joi.number().integer().positive(),
  },
};

export default (parent: KoaRouter) => {
  const router = new Router<Prime85State, Prime85Context>({
    prefix: '/commissions',
  });

  //router.use(requireAuthentication);

  router.get('/', requireAuthentication, validate(getAllCommissions.validationScheme), getAllCommissions);
  router.get('/:id', requireAuthentication, validate(getCommissionById.validationScheme), getCommissionById);
  router.post('/', requireAuthentication, validate(createCommission.validationScheme), createCommission);
  router.put('/:id', requireAuthentication, validate(updateCommission.validationScheme), updateCommission);
  router.delete('/:id', requireAuthentication, validate(deleteCommission.validationScheme), deleteCommission);

  parent.use(router.routes())
    .use(router.allowedMethods());
};
