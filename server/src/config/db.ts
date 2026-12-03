import fs from 'node:fs';
import mongoose from 'mongoose';
import { MongoMemoryServer } from 'mongodb-memory-server';
import { env } from './env.js';

let memoryServer: MongoMemoryServer | null = null;

/**
 * MongoDB connection (tutorial 2 pattern). Connects to DATABASE_URL when
 * set; otherwise starts an in-memory MongoDB so the app still runs for
 * local demo/verification.
 *
 * The in-memory server uses a FIXED port (47017) and a fixed data folder
 * (./.mongo-data) on purpose: the seed script connects to that same
 * server, so seeded data shows up in the running API. Data in .mongo-data
 * survives restarts; delete the folder to start fresh. This is demo only —
 * set a real DATABASE_URL for any persistent deployment.
 */
const MEMORY_PORT = 47017;
const MEMORY_URI = `mongodb://127.0.0.1:${MEMORY_PORT}/parcelpro`;

const connectDB = async (): Promise<void> => {
  try {
    let uri = env.DATABASE_URL;
    if (!uri) {
      console.warn(
        '[db] DATABASE_URL is not set — starting in-memory MongoDB (demo only, data is lost on restart).',
      );
      // The data folder must exist before mongod starts.
      fs.mkdirSync('./.mongo-data', { recursive: true });
      memoryServer = await MongoMemoryServer.create({
        instance: {
          port: MEMORY_PORT,
          dbPath: './.mongo-data',
          storageEngine: 'wiredTiger',
        },
      });
      // getUri() without a name picks a RANDOM database name — always pass
      // 'parcelpro' so the API and the seed script use the same database.
      uri = memoryServer.getUri('parcelpro');
    }
    await mongoose.connect(uri);
    console.log('MongoDB connected successfully');
  } catch (error) {
    console.error('MongoDB connection failed:', error);
    throw error;
  }
};

mongoose.connection.on('connected', () => {
  console.log('Mongoose connected to MongoDB');
});

mongoose.connection.on('disconnected', () => {
  console.warn('Mongoose disconnected from MongoDB');
});

mongoose.connection.on('error', (error) => {
  console.error('Mongoose connection error:', error);
});

const disconnectDB = async (): Promise<void> => {
  await mongoose.connection.close();
  if (memoryServer) {
    await memoryServer.stop();
    memoryServer = null;
  }
};

export { disconnectDB, MEMORY_URI };
export default connectDB;
