// src/rest/session.ts
import Router from '@koa/router';
import type { Prime85State, Prime85Context, KoaRouter, KoaContext } from '../types/koa';
import validate from '../core/validation';
import type { loginRequest, loginResponse } from '../types/user';
import Joi from 'joi';
import { authDelay } from '../core/auth';

import passport from '../core/passport';
import { generateJWT } from '../core/jwt';

const login = async (ctx: KoaContext<loginResponse, void, loginRequest>) => {
  const user = ctx.state.user as any;
  const token = await generateJWT(user);

  ctx.status = 200;
  ctx.body = { token };
};

login.validationscheme = {
  body: {
    email: Joi.string().email(),
    password: Joi.string(),
  },
};

export default function installSessionRoutes(parent: KoaRouter) {
  const router = new Router<Prime85State, Prime85Context>({ prefix: '/sessions' });

  router.post(
    '/',
    authDelay,
    validate(login.validationscheme),
    passport.authenticate('local', { session: false }),
    login,
  );

  parent.use(router.routes()).use(router.allowedMethods());
};
