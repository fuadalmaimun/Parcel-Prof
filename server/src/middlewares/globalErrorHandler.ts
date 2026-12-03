/**
 * The last stop for every error in the app. It turns any error into
 * one clean JSON reply — { success: false, message } — with the
 * right status code, and logs the details for the developer.
 */
import type { ErrorRequestHandler } from 'express';
import mongoose from 'mongoose';
import AppError from '../errors/AppError.js';

const globalErrorHandler: ErrorRequestHandler = (
  err,
  req,
  res,
  next,
) => {
  let statusCode = 500;
  let message = 'Internal Server Error';

  if (err instanceof AppError) {
    statusCode = err.statusCode;
    message = err.message;
  } else if (err instanceof mongoose.Error.ValidationError) {
    statusCode = 400;
    message = Object.values(err.errors)
      .map((e) => e.message)
      .join('; ');
  } else if (err instanceof mongoose.Error.CastError) {
    statusCode = 400;
    message = `Invalid ${err.path}: ${err.value}`;
  } else if (
    err &&
    typeof err === 'object' &&
    'code' in err &&
    (err as { code?: unknown }).code === 11000
  ) {
    statusCode = 409;
    const fields = Object.keys(
      (err as { keyValue?: Record<string, unknown> }).keyValue ?? {},
    ).join(', ');
    message = fields
      ? `Duplicate value for: ${fields}`
      : 'Duplicate value violates a unique constraint';
  } else if (err instanceof SyntaxError) {
    statusCode = 400;
    message = 'Invalid JSON in request body';
  }

  if (res.headersSent) {
    return next(err);
  }

  if (statusCode === 500) {
    console.error(err);
  }

  res.status(statusCode).json({
    success: false,
    message,
  });
};

export default globalErrorHandler;
