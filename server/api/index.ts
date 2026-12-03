/**
 * Vercel entry point: it exports the Express app WITHOUT starting
 * a server, so Vercel can run it as a serverless function.
 * Local development uses src/server.ts instead.
 */
import type { IncomingMessage, ServerResponse } from 'node:http';
import app from '../src/app.js';
import connectDB from '../src/config/db.js';

/**
 * Vercel serverless entry point: exports the Express app without calling
 * listen(). The DB connection is established once per cold start and reused.
 */
let dbReady: Promise<void> | null = null;

const handler = async (req: IncomingMessage, res: ServerResponse) => {
  if (!dbReady) dbReady = connectDB();
  await dbReady;
  return (app as unknown as (req: IncomingMessage, res: ServerResponse) => void)(
    req,
    res,
  );
};

export default handler;
