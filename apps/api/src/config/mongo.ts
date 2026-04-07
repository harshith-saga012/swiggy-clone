import mongoose from 'mongoose';
import { env } from './env.js';

let connectionPromise: Promise<typeof mongoose> | null = null;

export async function connectMongo() {
  if (!env.mongoUri) {
    return null;
  }

  if (!connectionPromise) {
    connectionPromise = mongoose.connect(env.mongoUri, {
      dbName: env.mongoDbName
    });
  }

  const connection = await connectionPromise;

  if (!connection.connection.db) {
    throw new Error('MongoDB connection did not initialize a database handle');
  }

  await connection.connection.db.admin().command({ ping: 1 });

  return connection;
}

export async function checkMongoHealth() {
  if (!env.mongoUri) {
    return { connected: false, readyState: mongoose.connection.readyState, dbName: env.mongoDbName };
  }

  if (mongoose.connection.readyState !== 1) {
    await connectMongo();
  }

  await mongoose.connection.db?.admin().command({ ping: 1 });

  return {
    connected: mongoose.connection.readyState === 1,
    readyState: mongoose.connection.readyState,
    dbName: mongoose.connection.db?.databaseName ?? env.mongoDbName
  };
}