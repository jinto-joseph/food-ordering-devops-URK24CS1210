import { Order } from '../models/Order.js';
import { Restaurant } from '../models/Restaurant.js';
import { createOrder } from '../services/orderService.js';
import { HttpError } from '../utils/HttpError.js';
import { emitOrderUpdate } from '../socket/index.js';
export async function place(req,res) {
  if(!req.body.deliveryAddress) throw new HttpError(400,'Delivery address required.');
  const order=await createOrder({...req.body,customer:req.user._id});
  res.status(201).json({success:true,data:{order}});
}
export async function mine(req,res) {
  let filter;
  if (req.user.role === 'customer') filter = { customer: req.user._id };
  else if (req.user.role === 'delivery_partner') filter = { deliveryPartner: req.user._id };
  else {
    const owned = await Restaurant.find({ owner: req.user._id }).distinct('_id');
    filter = { restaurant: { $in: owned } };
  }
  const orders=await Order.find(filter).populate('restaurant','name address').populate('customer','name phone').populate('deliveryPartner','name phone').sort({createdAt:-1});
  res.json({success:true,data:{orders}});
}
const transitions={pending_payment:['placed','cancelled'],placed:['accepted','cancelled'],accepted:['preparing','cancelled'],preparing:['ready_for_pickup'],ready_for_pickup:['picked_up'],picked_up:['delivered'],delivered:[],cancelled:[]};
export async function status(req,res) {
  const order=await Order.findById(req.params.id); if(!order) throw new HttpError(404,'Order not found.');
  const next=req.body.status; if(!transitions[order.status]?.includes(next)) throw new HttpError(400,'Invalid order status transition.');
  if(req.user.role==='restaurant_owner') {
    const owns=await Restaurant.exists({_id:order.restaurant,owner:req.user._id});
    if(!owns||!['accepted','preparing','ready_for_pickup','cancelled'].includes(next)) throw new HttpError(403,'Not permitted.');
  } else if(req.user.role==='delivery_partner') {
    if(String(order.deliveryPartner)!==String(req.user._id)||!['picked_up','delivered'].includes(next)) throw new HttpError(403,'Order not assigned to you or transition not permitted.');
  } else throw new HttpError(403,'Not permitted.');
  order.status=next; if(next==='delivered') order.deliveredAt=new Date(); await order.save(); emitOrderUpdate(order);
  res.json({success:true,data:{order}});
}
