/**
 * A tiny wrapper that catches errors from async route handlers and
 * passes them to the error handler — so controllers never need
 * try / catch blocks.
 */
import type { RequestHandler } from 'express';

const catchAsync = (fn: RequestHandler): RequestHandler => {
  return async (req, res, next) => {
    try {
      await fn(req, res, next);
    } catch (error) {
      next(error);
    }
  };
};

export default catchAsync;
