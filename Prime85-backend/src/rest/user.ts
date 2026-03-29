// src/rest/health.ts
import Router from '@koa/router';
import * as userService from '../service/user';
import type {
  GetAllUsersResponse,
  GetUserByIdResponse,
  CreateUserRequest,
  loginResponse,
  UserEarnings} from '../types/user';
import type {
  UpdateUserRequest,
  UpdateUserResponse,
} from '../types/user';
import type { IdParams } from '../types/common';
import type { KoaContext, KoaRouter, Prime85Context, Prime85State } from '../types/koa';
import Joi from 'joi';
import validate from '../core/validation';
import { requireAuthentication, makeRequireRole } from '../core/auth';
import Roles from '../core/roles';
import type { Next } from 'koa';
import type { GetUserRequest } from '../types/user';
import { authDelay } from '../core/auth';

const checkUserId = (ctx: KoaContext<unknown, GetUserRequest>, next: Next) => {
  const { userId, roles } = ctx.state.session;
  const { id } = ctx.params;

  if (id !== 'me' && id !== userId && !roles.includes(Roles.ADMIN)) {
    return ctx.throw(
      403,
      'You are not allowed to view this user\'s information',
      { code: 'FORBIDDEN' },
    );
  }
  return next();
};

//get all users
const getAllUsers = async (ctx: KoaContext<GetAllUsersResponse>) => {
  const users = await userService.getAll();
  ctx.body = { items: users };
};
getAllUsers.validationScheme = null;

//get user by id
const getUserById = async (ctx: KoaContext<GetUserByIdResponse, GetUserRequest>) => {
  const user = await userService.getById(
    ctx.params.id == 'me' ? ctx.state.session.userId : ctx.params.id);
  ctx.status = 200;
  ctx.body = user;
};
getUserById.validationScheme = {
  params: {
    id: Joi.alternatives().try(
      Joi.number().integer().positive(),
      Joi.string().valid('me'),
    ),
  },
};

//get all earnings
const getEarnings = async (ctx: KoaContext<{ items: UserEarnings[] }>) => {
  const earnings = await userService.getEarnings();
  ctx.body = { items: earnings };
};

getEarnings.validationScheme = null;

//post user
const register = async (ctx: KoaContext<loginResponse, void, CreateUserRequest>) => {
  const token = await userService.register(ctx.request.body!);
  ctx.body = {
    token,
  };
};
register.validationScheme = {
  body: {
    name: Joi.string(),
    email: Joi.string().email(),
    password: Joi.string(),
    phone_number: Joi.string(),
    rate: Joi.number(),
  },
};

//update user
const updateUser = async (ctx: KoaContext<UpdateUserResponse, IdParams, UpdateUserRequest>) => {
  const updatedUser = await userService.updateById(ctx.params.id, ctx.request.body!);
  ctx.body = updatedUser;
};
updateUser.validationScheme = {
  params: {
    id: Joi.number().integer().positive(),
  }, body: {
    name: Joi.string(),
    email: Joi.string().email(),
    phone_number: Joi.string(),
    rate: Joi.number(),
  },
};

//delete user
const deleteUser = async (ctx: KoaContext<void, IdParams>) => {
  await userService.deleteById(ctx.params.id);
  ctx.status = 204;
};
deleteUser.validationScheme = {
  params: {
    id: Joi.number().integer().positive(),
  },
};

export default (parent: KoaRouter) => {
  const router = new Router<Prime85State, Prime85Context>({prefix: '/users'});
  router.post('/', authDelay, validate(register.validationScheme), register);
  
  const requireAdmin = makeRequireRole(Roles.ADMIN);

  router.get('/', requireAuthentication, requireAdmin, validate(getAllUsers.validationScheme),
    getAllUsers); // eerst nog checken of aangemeld is

  router.get('/earnings', validate(getEarnings.validationScheme), getEarnings);

  router.get('/:id',
    requireAuthentication,
    checkUserId,
    validate(getUserById.validationScheme),
    getUserById,
  );

  router.put('/:id', requireAuthentication, checkUserId, validate(updateUser.validationScheme),
    updateUser);
  router.delete('/:id', requireAuthentication, checkUserId, validate(deleteUser.validationScheme),
    deleteUser);

  parent.use(router.routes())
    .use(router.allowedMethods());
};
