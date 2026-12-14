import crypto from 'node:crypto';
import { Order } from '../models/Order.js';
import { Payment } from '../models/Payment.js';
import { HttpError } from '../utils/HttpError.js';
import { emitOrderUpdate } from '../socket/index.js';
export async function simulate(req,res) {
  const {orderId,outcome='success'}=req.body;
  if(!['success','failed'].includes(outcome)) throw new HttpError(400,'Outcome must be success or failed.');
  const order=await Order.findOne({_id:orderId,customer:req.user._id});
  if(!order) throw new HttpError(404,'Order not found.');
  if(order.status!=='pending_payment'||order.paymentStatus!=='pending') throw new HttpError(409,'Order is not awaiting payment.');
  const payment=await Payment.create({order:order._id,customer:req.user._id,amount:order.total,status:outcome,reference:`SIM-${crypto.randomUUID()}`});
  order.paymentStatus=outcome==='success'?'paid':'failed'; order.status=outcome==='success'?'placed':'pending_payment'; await order.save(); emitOrderUpdate(order);
  res.status(201).json({success:true,message:'Simulation only — no real money charged.',data:{payment:{reference:payment.reference,amount:payment.amount,status:payment.status},order}});
}
