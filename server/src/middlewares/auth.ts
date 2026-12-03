/**
 * "protect" checks the JWT on every private request and loads the
 * fresh user from the database each time — so a suspended user is
 * blocked right away, even with a still-valid token.
 * "allowRoles(...)" only lets certain roles through (admin,
 * operator, customer).
 */
import type { NextFunction, Request, Response } from 'express';
import jwt from 'jsonwebtoken';
import AppError from '../errors/AppError.js';
import { env } from '../config/env.js';
import User from '../modules/users/user.model.js';
import type { UserRole, UserStatus } from '../modules/users/user.interface.js';

export interface AuthUser {
  id: string;
  role: UserRole;
  status: UserStatus;
  branch?: string | null;
  name: string;
  email: string;
}

declare global {
  // eslint-disable-next-line @typescript-eslint/no-namespace
  namespace Express {
    interface Request {
      user?: AuthUser;
    }
  }
}

interface JwtPayload {
  id: string;
  role: UserRole;
}

/**
 * Protect: verifies the JWT, then loads the user fresh from the database on
 * EVERY authenticated request. A suspended/deactivated user is blocked
 * immediately — even with a still-valid token.
 */
const protect = async (req: Request, _res: Response, next: NextFunction) => {
  const header = req.headers.authorization;
  if (!header || !header.startsWith('Bearer ')) {
    throw new AppError(401, 'Not authorized — please log in');
  }
  const token = header.split(' ')[1];
  let decoded: JwtPayload;
  try {
    decoded = jwt.verify(token, env.JWT_SECRET) as JwtPayload;
  } catch {
    throw new AppError(401, 'Invalid or expired token — please log in again');
  }

  const user = await User.findById(decoded.id);
  if (!user) {
    throw new AppError(401, 'User no longer exists');
  }
  if (user.status !== 'active') {
    throw new AppError(
      403,
      `Your account is ${user.status} — please contact support`,
    );
  }

  req.user = {
    id: String(user._id),
    role: user.role,
    status: user.status,
    branch: user.branch ? String(user.branch) : null,
    name: user.name,
    email: user.email,
  };
  next();
};

/** Authorize: only the given roles may reach the route. */
const authorize =
  (...roles: UserRole[]) =>
  (req: Request, _res: Response, next: NextFunction) => {
    if (!req.user || !roles.includes(req.user.role)) {
      throw new AppError(403, 'Forbidden — your role cannot do this');
    }
    next();
  };

export { protect, authorize };
