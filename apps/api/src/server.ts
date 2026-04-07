import { createServer } from 'node:http';
import { Server, type Socket } from 'socket.io';
import { createApp } from './app.js';
import { connectMongo } from './config/mongo.js';
import { seedDemoData } from './data/seed.js';
import { env } from './config/env.js';
import { setSocketServer } from './services/realtime.service.js';

async function bootstrap() {
  const mongoConnection = await connectMongo();
  if (mongoConnection) {
    console.log(`Mongo connected: ${mongoConnection.connection.db?.databaseName ?? env.mongoDbName}`);
  }
  await seedDemoData();

  const app = createApp();
  const httpServer = createServer(app);
  const socketServer = new Server(httpServer, {
    cors: {
      origin: '*'
    }
  });

  setSocketServer(socketServer);

  socketServer.on('connection', (socket: Socket) => {
    socket.emit('connection:ready', { message: 'Realtime channel connected' });
  });

  httpServer.listen(env.port, () => {
    console.log(`API listening on port ${env.port}`);
  });
}

void bootstrap();
