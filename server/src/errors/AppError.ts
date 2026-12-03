/**
 * A small error class for "expected" errors — for example
 * "parcel not found" or "you are not allowed to do that".
 * It carries an HTTP status code, so the error handler knows
 * exactly what to send back to the client.
 */
class AppError extends Error {
  public statusCode: number;

  constructor(statusCode: number, message: string) {
    super(message);
    this.statusCode = statusCode;
    Error.captureStackTrace(this, this.constructor);
  }
}

export default AppError;
