// src/types/koa.ts
import type { ParameterizedContext } from 'koa';
import type Application from 'koa';
import type Router from '@koa/router';
import type { SessionInfo } from './auth';

export interface Prime85State {
  session: SessionInfo;
  user?: unknown;
}

export interface Prime85Context<
  Params = unknown,
  RequestBody = unknown,
  Query = unknown,
> {
  params: Params;
  request: {
    body: RequestBody;
    query: Query;
    params: Params;
  };
}

export type KoaContext<
  ResponseBody = unknown,
  Params = unknown,
  RequestBody = unknown,
  Query = unknown,
> = ParameterizedContext<
  Prime85State,
  Prime85Context<Params, RequestBody, Query>,
  ResponseBody
>;

export interface KoaApplication extends Application<Prime85State, Prime85Context> {}

export interface KoaRouter extends Router<Prime85State, Prime85Context> {}
