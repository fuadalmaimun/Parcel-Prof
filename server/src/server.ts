/**
 * Starts the server: connects to MongoDB first, then listens on
 * PORT. It also shuts down cleanly (closes the database) when
 * you press Ctrl+C.
 */
import mongoose from 'mongoose';
import app from './app.js';
import { env } from './config/env.js';
import connectDB, { disconnectDB } from './config/db.js';

const startServer = async (): Promise<void> => {
  try {
    // Connect to MongoDB before accepting requests (tutorial 2).
    await connectDB();

    const server = app.listen(env.PORT, () => {
      console.log(`Server is running on http://localhost:${env.PORT}`);
    });

    const shutdown = async (signal: string): Promise<void> => {
      console.log(`${signal} received. Closing application...`);
      try {
        server.close();
        await disconnectDB();
        console.log('MongoDB connection closed');
        process.exit(0);
      } catch (error) {
        console.error('Error during shutdown:', error);
        process.exit(1);
      }
    };

    process.on('SIGINT', () => {
      void shutdown('SIGINT');
    });
    process.on('SIGTERM', () => {
      void shutdown('SIGTERM');
    });
  } catch (error) {
    console.error('Application startup failed:', error);
    process.exit(1);
  }
};

void startServer();
