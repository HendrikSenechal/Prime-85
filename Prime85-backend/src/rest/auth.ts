// src/rest/auth.ts
import Router from '@koa/router';
import config from 'config';
import passport from '../core/passport';
import { generateJWT } from '../core/jwt';
import { prisma } from '../data';
import type { KoaRouter, Prime85State, Prime85Context } from '../types/koa';

const FRONTEND_URL =
  (config.has('app.frontEndUrl') && config.get<string>('app.frontEndUrl')) ||
  process.env.FRONTEND_URL || 'http://localhost:5173';

export default function installAuthRoutes(parent: KoaRouter) {
  const router = new Router<Prime85State, Prime85Context>({ prefix: '/auth' });

  router.get(
    '/google',
    passport.authenticate('google', {
      session: false,
      scope: ['profile', 'email'],
      prompt: 'select_account',
    }),
  );
  
  router.get(
    '/google/callback',
    passport.authenticate('google', {
      session: false,
      failureRedirect: `${FRONTEND_URL}/login?error=google`,
    }),
    async (ctx) => {
      const { email } = ctx.state.user as { id: number; email: string };

      const dbUser = await prisma.user.findUnique({ where: { email } });
      if (!dbUser) {
        ctx.redirect(`${FRONTEND_URL}/login?error=nouser`);
        return;
      }

      const token = await generateJWT(dbUser);

      ctx.redirect(`${FRONTEND_URL}/oauth/callback?token=${encodeURIComponent(token)}`);
    },
  );

  parent.use(router.routes()).use(router.allowedMethods());
}
