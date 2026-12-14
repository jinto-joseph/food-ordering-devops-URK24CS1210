import jwt from 'jsonwebtoken';
import { env } from '../config/env.js';
export const createToken = id => jwt.sign({ sub: id }, env.jwtSecret, { expiresIn: env.jwtExpiresIn });
