/**
 * Creates the Express app. Sets up JSON parsing, CORS, the /api/v1
 * routes, the 404 handler and the global error handler.
 * This file does NOT start the server — server.ts does that, and
 * api/index.ts re-uses this same app for Vercel.
 */
import express from 'express';
import cors from 'cors';
import router from './routes/index.js';
import globalErrorHandler from './middlewares/globalErrorHandler.js';
import AppError from './errors/AppError.js';

const app = express();

const allowedOrigins = [
  'http://localhost:3000',
  'https://parcelpro-omega.vercel.app',
];

const corsOptions: cors.CorsOptions = {
  origin: allowedOrigins,
  methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization'],
  optionsSuccessStatus: 204,
};

// Handle browser preflight before body parsing and route dispatch, including
// requests forwarded through Vercel's catch-all serverless route.
app.options(/.*/, cors(corsOptions));
app.use(cors(corsOptions));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Safety net: when a request has NO JSON body (for example a POST with no
// body at all), express leaves req.body as undefined. Destructuring
// undefined crashes the server with a 500, so always give it an empty
// object instead. Controllers can then safely read req.body fields.
app.use((req, _res, next) => {
  if (req.body === undefined) {
    req.body = {};
  }
  next();
});

app.get('/', (req, res) => {
  res.status(200).json({
    success: true,
    message: 'ParcelPro API is running',
  });
});

app.get('/api/v1/health', (req, res) => {
  res.status(200).json({ success: true, message: 'ok' });
});

// Register all application routes
app.use('/api/v1', router);

// Unknown route
app.use((req, _res, next) => {
  next(new AppError(404, `Route not found: ${req.method} ${req.originalUrl}`));
});

// Global error handler
app.use(globalErrorHandler);

export default app;
