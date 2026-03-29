import Router from '@koa/router';
import installHealthRouter from './health';
import installTransactionRouter from './commission';
import installClientRouter from './client';
import installUserRouter from './user';
import installShootRouter from './shoot';
import installSessionRoutes from './session';
import installAuthRoutes from './auth';
import type { KoaApplication, Prime85State, Prime85Context } from '../types/koa';

/**
 * @swagger
 * components:
 *   schemas:
 *     Base:
 *       required:
 *         - id
 *       properties:
 *         id:
 *           type: integer
 *           format: "int32"
 */

/**
 * @swagger
 * components:
 *   parameters:
 *     idParam:
 *       in: path
 *       name: id
 *       description: Id of the item to fetch/update/delete
 *       required: true
 *       schema:
 *         type: integer
 *         format: "int32"
 */

/**
 * @swagger
 * components:
 *  securitySchemes:
 *    bearerAuth: # arbitrary name for the security scheme
 *      type: http
 *      scheme: bearer
 *      bearerFormat: JWT # optional, arbitrary value for documentation purposes
 */

/**
 * @swagger
 * components:
 *   responses:
 *     400BadRequest:
 *       description: You provided invalid data
 *     401Unauthorized:
 *       description: You need to be authenticated to access this resource
 *     403Forbidden:
 *       description: You don't have access to this resource
 *     404NotFound:
 *       description: The requested resource could not be found
 */

export default (app: KoaApplication) => { 
  const router = new Router<Prime85State, Prime85Context>({
    prefix: '/api',
  });

  installHealthRouter(router);

  installTransactionRouter(router);
  installClientRouter(router);
  installUserRouter(router);
  installShootRouter(router);
  installSessionRoutes(router);

  installAuthRoutes(router);

  app.use(router.routes())
    .use(router.allowedMethods());

};
