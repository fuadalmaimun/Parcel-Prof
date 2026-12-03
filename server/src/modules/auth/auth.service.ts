/**
 * The real auth logic: creating users, checking passwords with
 * bcrypt, and signing JWT tokens. Google login lives here too —
 * it only works once GOOGLE_CLIENT_ID is set in .env.
 */
import crypto from 'node:crypto';
import jwt from 'jsonwebtoken';
import AppError from '../../errors/AppError.js';
import { env } from '../../config/env.js';
import User from '../users/user.model.js';
import type { IUser } from '../users/user.interface.js';
import Branch from '../branches/branch.model.js';

const signToken = (user: IUser): string =>
  jwt.sign({ id: String(user._id), role: user.role }, env.JWT_SECRET, {
    expiresIn: env.JWT_EXPIRES_IN,
  } as jwt.SignOptions);

const toPublicUser = (user: IUser) => ({
  id: String(user._id),
  name: user.name,
  email: user.email,
  phone: user.phone,
  photo: user.photo,
  role: user.role,
  branch: user.branch ? String(user.branch) : null,
  status: user.status,
});

const register = async (data: {
  name: string;
  email: string;
  password: string;
  phone: string;
  role?: string;
  branch?: string;
}) => {
  const exists = await User.findOne({ email: data.email.toLowerCase() });
  if (exists) throw new AppError(409, 'An account with this email already exists');

  // Public registration allows customer, or operator with a chosen branch.
  // Anything else (e.g. admin) is forced to customer — never taken as-is.
  let role: 'customer' | 'operator' = 'customer';
  let branch: string | undefined;
  if (data.role === 'operator') {
    if (!data.branch || typeof data.branch !== 'string' || !data.branch.trim()) {
      throw new AppError(400, 'Branch is required for operator accounts');
    }
    const found = await Branch.findById(data.branch.trim());
    if (!found || found.active === false) {
      throw new AppError(400, 'Selected branch is not available');
    }
    role = 'operator';
    branch = String(found._id);
  }

  const user = await User.create({
    name: data.name,
    email: data.email.toLowerCase(),
    password: data.password,
    phone: data.phone,
    role,
    ...(branch ? { branch } : {}),
  });
  return { user: toPublicUser(user), token: signToken(user) };
};

const login = async (email: string, password: string) => {
  const user = await User.findOne({ email: email.toLowerCase() }).select(
    '+password',
  );
  if (!user) throw new AppError(401, 'Invalid email or password');
  if (user.status !== 'active') {
    throw new AppError(403, `Your account is ${user.status} — please contact support`);
  }
  const ok = await user.comparePassword(password);
  if (!ok) throw new AppError(401, 'Invalid email or password');
  return { user: toPublicUser(user), token: signToken(user) };
};

interface GoogleTokenInfo {
  aud?: string;
  email?: string;
  name?: string;
  picture?: string;
  sub?: string;
}

/**
 * Google login (OAuth-ready). Requires GOOGLE_CLIENT_ID to be configured.
 * Verifies the ID token with Google, then finds or creates the account.
 * This is a real verification path — no login is faked.
 */
const googleLogin = async (idToken: string) => {
  if (!env.GOOGLE_CLIENT_ID) {
    throw new AppError(
      501,
      'Google login is not configured — add GOOGLE_CLIENT_ID and GOOGLE_CLIENT_SECRET to .env to enable it',
    );
  }
  const res = await fetch(
    `https://oauth2.googleapis.com/tokeninfo?id_token=${encodeURIComponent(idToken)}`,
  );
  if (!res.ok) throw new AppError(401, 'Invalid Google token');
  const info = (await res.json()) as GoogleTokenInfo;
  if (info.aud !== env.GOOGLE_CLIENT_ID || !info.email || !info.sub) {
    throw new AppError(401, 'Google token verification failed');
  }

  let user = await User.findOne({ googleId: info.sub });
  if (!user) {
    user = await User.findOne({ email: info.email.toLowerCase() });
  }
  if (user) {
    if (user.status !== 'active') {
      throw new AppError(403, `Your account is ${user.status} — please contact support`);
    }
    if (!user.googleId) {
      user.googleId = info.sub;
      await user.save();
    }
    return { user: toPublicUser(user), token: signToken(user) };
  }

  const created = await User.create({
    name: info.name || info.email.split('@')[0],
    email: info.email.toLowerCase(),
    password: crypto.randomBytes(24).toString('hex'),
    phone: '00000000000', // Google accounts have no phone yet — editable in profile
    photo: info.picture || '',
    role: 'customer',
    googleId: info.sub,
  });
  return { user: toPublicUser(created), token: signToken(created) };
};

const forgotPassword = async (email: string) => {
  const user = await User.findOne({ email: email.toLowerCase() });
  // Always return the same generic message so account existence is not leaked.
  if (!user) return { resetToken: null as string | null };
  const token = crypto.randomBytes(32).toString('hex');
  user.resetPasswordToken = crypto
    .createHash('sha256')
    .update(token)
    .digest('hex');
  user.resetPasswordExpires = new Date(Date.now() + 60 * 60 * 1000);
  await user.save({ validateBeforeSave: false });
  // Demo convenience only: in development the token is returned so the
  // password-reset flow can be tested without an email service. In
  // production the token must be emailed instead — never returned.
  return { resetToken: env.NODE_ENV === 'production' ? null : token };
};

const resetPassword = async (token: string, newPassword: string) => {
  const hashed = crypto.createHash('sha256').update(token).digest('hex');
  const user = await User.findOne({
    resetPasswordToken: hashed,
    resetPasswordExpires: { $gt: new Date() },
  }).select('+resetPasswordToken +resetPasswordExpires');
  if (!user) throw new AppError(400, 'Reset token is invalid or has expired');
  user.password = newPassword;
  user.resetPasswordToken = undefined;
  user.resetPasswordExpires = undefined;
  await user.save();
  return { user: toPublicUser(user), token: signToken(user) };
};

export const authService = {
  register,
  login,
  googleLogin,
  forgotPassword,
  resetPassword,
  toPublicUser,
};
