import { Server } from 'socket.io';
import jwt from 'jsonwebtoken';
import { env } from '../config/env.js';
let io;
export function initSocket(server) {
  io = new Server(server, { cors: { origin: env.clientOrigin } });
  io.use((socket, next) => {
    try { socket.userId = jwt.verify(socket.handshake.auth?.token, env.jwtSecret).sub; next(); }
    catch { next(new Error('Socket authentication failed')); }
  });
  io.on('connection', socket => {
    socket.join(`user:${socket.userId}`);
    socket.on('join-order', id => { if (typeof id === 'string') socket.join(`order:${id}`); });
  });
}
export function emitOrderUpdate(order) {
  if (!io) return;
  const data = { orderId: String(order._id), status: order.status };
  io.to(`user:${order.customer}`).emit('order:updated', data);
  if (order.deliveryPartner) io.to(`user:${order.deliveryPartner}`).emit('order:updated', data);
  io.to(`order:${order._id}`).emit('order:updated', data);
}
