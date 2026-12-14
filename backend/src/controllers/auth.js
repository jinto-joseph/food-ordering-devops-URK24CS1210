import bcrypt from 'bcryptjs';
import { User } from '../models/User.js';
import { createToken } from '../utils/token.js';
import { HttpError } from '../utils/HttpError.js';
const view = u => ({ id:u._id, name:u.name, email:u.email, phone:u.phone, role:u.role, loyaltyPoints:u.loyaltyPoints });
export async function register(req,res) {
  const {name,email,password,phone,role='customer'} = req.body;
  if (!name || !email || !password) throw new HttpError(400,'Name, email and password are required.');
  if (password.length < 8) throw new HttpError(400,'Password must be at least 8 characters.');
  if (!['customer','delivery_partner'].includes(role)) throw new HttpError(400,'This role cannot self-register.');
  const normalized = String(email).toLowerCase().trim();
  if (await User.exists({email:normalized})) throw new HttpError(409,'Email already registered.');
  const u = await User.create({name,email:normalized,passwordHash:await bcrypt.hash(password,12),phone,role});
  res.status(201).json({success:true,data:{user:view(u),token:createToken(u._id)}});
}
export async function login(req,res) {
  const {email,password} = req.body;
  if (!email || !password) throw new HttpError(400,'Email and password are required.');
  const u = await User.findOne({email:String(email).toLowerCase().trim()}).select('+passwordHash');
  if (!u || !u.isActive || !await bcrypt.compare(password,u.passwordHash)) throw new HttpError(401,'Invalid email or password.');
  res.json({success:true,data:{user:view(u),token:createToken(u._id)}});
}
export async function me(req,res) { res.json({success:true,data:{user:view(req.user)}}); }
