import jwt from 'jsonwebtoken';
import { env } from '../config/env.js';
import { User } from '../models/User.js';
import { HttpError } from '../utils/HttpError.js';
import { asyncHandler } from '../utils/asyncHandler.js';
export const requireAuth = asyncHandler(async (req, res, next) => {
  const [scheme, token] = (req.headers.authorization || '').split(' ');
  if (scheme !== 'Bearer' || !token) throw new HttpError(401, 'Authentication required.');
  let payload;
  try { payload = jwt.verify(token, env.jwtSecret); } catch { throw new HttpError(401, 'Invalid or expired token.'); }
  req.user = await User.findById(payload.sub).select('-passwordHash');
  if (!req.user || !req.user.isActive) throw new HttpError(401, 'Account unavailable.');
  next();
});
export const allowRoles = (...roles) => (req, res, next) =>
  req.user && roles.includes(req.user.role) ? next() : next(new HttpError(403, 'Insufficient permissions.'));
