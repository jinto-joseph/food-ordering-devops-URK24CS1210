import { User } from '../models/User.js';
import { Order } from '../models/Order.js';
import { HttpError } from '../utils/HttpError.js';
export async function availability(req,res) {
  if(typeof req.body.isAvailable!=='boolean') throw new HttpError(400,'isAvailable must be boolean.');
  req.user.deliveryProfile.isAvailable=req.body.isAvailable; await req.user.save();
  res.json({success:true,data:{isAvailable:req.body.isAvailable}});
}
export async function location(req,res) {
  const lon=Number(req.body.longitude),lat=Number(req.body.latitude);
  if(!Number.isFinite(lon)||!Number.isFinite(lat)||lon < -180||lon>180||lat < -90||lat>90) throw new HttpError(400,'Valid longitude and latitude required.');
  req.user.deliveryProfile.location={type:'Point',coordinates:[lon,lat]}; req.user.deliveryProfile.lastLocationUpdate=new Date(); await req.user.save();
  res.json({success:true,data:{location:req.user.deliveryProfile.location}});
}
export async function nearby(req,res) {
  const lon=Number(req.query.longitude),lat=Number(req.query.latitude),distance=Math.min(Number(req.query.maxDistance||5000),20000);
  if(!Number.isFinite(lon)||!Number.isFinite(lat)) throw new HttpError(400,'longitude and latitude query parameters required.');
  const partners=await User.find({role:'delivery_partner',isActive:true,'deliveryProfile.isAvailable':true,'deliveryProfile.lastLocationUpdate':{$gte:new Date(Date.now()-300000)},'deliveryProfile.location':{$near:{$geometry:{type:'Point',coordinates:[lon,lat]},$maxDistance:distance}}}).select('name phone deliveryProfile').limit(20);
  res.json({success:true,data:{partners}});
}
export async function assign(req,res) {
  const order=await Order.findById(req.params.orderId); if(!order) throw new HttpError(404,'Order not found.');
  const ownsRestaurant = await (await import('../models/Restaurant.js')).Restaurant.exists({ _id: order.restaurant, owner: req.user._id });
  if (!ownsRestaurant) throw new HttpError(403, 'You do not own the restaurant for this order.');
  if (!['accepted','preparing','ready_for_pickup'].includes(order.status)) throw new HttpError(409, 'Order is not ready for delivery assignment.');
  const partner=await User.findOne({_id:req.body.partnerId,role:'delivery_partner','deliveryProfile.isAvailable':true});
  if(!partner) throw new HttpError(404,'Available partner not found.');
  order.deliveryPartner=partner._id; await order.save(); res.json({success:true,data:{order}});
}
