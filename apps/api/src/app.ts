import cors from 'cors';
import express from 'express';
import helmet from 'helmet';
import type { Request, Response } from 'express';
import { env } from './config/env.js';
import { checkMongoHealth } from './config/mongo.js';
import { routes } from './routes/index.js';
import { errorHandler, notFoundHandler } from './middleware/error.js';

export function createApp() {
  const app = express();

  app.use(helmet());
  app.use(
    cors(
      env.corsOrigin === '*'
        ? undefined
        : {
            origin: env.corsOrigin.split(',').map((origin) => origin.trim())
          }
    )
  );
  app.use(express.json());

  app.get('/health', async (_request: Request, response: Response) => {
    const mongo = await checkMongoHealth();

    response.json({
      status: mongo.connected ? 'ok' : 'degraded',
      mongo
    });
  });

  app.use('/api', routes);
  app.use(notFoundHandler);
  app.use(errorHandler);

  return app;
}
