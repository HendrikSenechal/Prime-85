import Koa from 'koa';
import config from 'config';
import { getLogger } from './core/logging';
import installRest from './rest';
import { initializeData, shutdownData } from './data';
import type { KoaApplication, Prime85Context, Prime85State } from './types/koa';
import installMiddlewares from './core/installMiddlewares';

const PORT = config.get<number>('port');

export interface Server {
  getApp(): KoaApplication;
  start(): Promise<void>;
  stop(): Promise<void>;
}

export default async function createServer(): Promise<Server> {
  const app = new Koa<Prime85State, Prime85Context>();

  installMiddlewares(app);
  await initializeData();
  installRest(app);

  return {
    getApp(){
      return app;
    },

    start() {
      return new Promise(
        (resolve) => {
          app.listen(PORT, () => {
            getLogger().info(`🚀 Server listening on http://localhost:${PORT}`); 
            resolve();
            // kan nog data aan toevoegen: ", {foo: bar}"
          });
        });
    },

    async stop(){
      app.removeAllListeners();
      await shutdownData();
      getLogger().info('Server stopped');
    },

  };

}

