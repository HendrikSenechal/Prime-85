// src/rest/health.ts
import Router from '@koa/router';
import * as shootService from '../service/shoot';
import type {
  GetAllShootsResponse,
  GetShootByIdResponse, CreateShootRequest,
  CreateShootResponse} from '../types/shoot';
import type {
  UpdateShootRequest,
  UpdateShootResponse,
} from '../types/shoot';
import type { IdParams } from '../types/common';
import type { KoaContext, KoaRouter, Prime85Context, Prime85State } from '../types/koa';
import Joi from 'joi';
import validate from '../core/validation';
import { requireAuthentication } from '../core/auth';

//get all shoots
const getAllShoots = async (ctx: KoaContext<GetAllShootsResponse>) => {
  const shoots = await shootService.getAll();
  ctx.body ={ items: shoots };
};
getAllShoots.validationScheme = null;

//get shoot by id
const getShootById = async (ctx: KoaContext<GetShootByIdResponse, IdParams>) => {
  ctx.body = await shootService.getById(ctx.params.id);
};
getShootById.validationScheme = {
  params: {
    id: Joi.number().integer().positive(),
  },
};

//post shoot
const createShoot = async (ctx: KoaContext<CreateShootResponse, void, CreateShootRequest>) => {
  const newShoot = await shootService.create(ctx.request.body!);
  ctx.body = newShoot;
};
createShoot.validationScheme = {
  body: {
    start: Joi.date().iso(),
    end: Joi.date().iso(),
    details: Joi.string(),
    status: Joi.string(),
    commissionId: Joi.number().integer().positive(),
    userId: Joi.number().integer().positive(),
  },
};

//update shoot
const updateShoot = async (ctx: KoaContext<UpdateShootResponse, IdParams, UpdateShootRequest>) => {
  const updatedShoot = await shootService.updateById(ctx.params.id, ctx.request.body!);
  ctx.body = updatedShoot;
};
updateShoot.validationScheme = {
  params: {
    id: Joi.number().integer().positive(),
  }, body: {
    start: Joi.date().iso(),
    end: Joi.date().iso(),
    details: Joi.string(),
    status: Joi.string(),
    commissionId: Joi.number().integer().positive(),
    userId: Joi.number().integer().positive(),
  },
};

//delete shoot
const deleteShoot = async (ctx: KoaContext<void, IdParams>) => {
  await shootService.deleteById(ctx.params.id);
  ctx.status = 204;
};
deleteShoot.validationScheme = {
  params: {
    id: Joi.number().integer().positive(),
  },
};

export default (parent: KoaRouter) => {
  const router = new Router<Prime85State, Prime85Context>({
    prefix: '/shoots',
  });

  router.get('/', requireAuthentication, validate(getAllShoots.validationScheme), getAllShoots);
  router.get('/:id', requireAuthentication, validate(getShootById.validationScheme), getShootById);
  router.post('/', requireAuthentication, validate(createShoot.validationScheme), createShoot);
  router.put('/:id', requireAuthentication, validate(updateShoot.validationScheme), updateShoot);
  router.delete('/:id', requireAuthentication, validate(deleteShoot.validationScheme), deleteShoot);

  parent.use(router.routes())
    .use(router.allowedMethods());
};
