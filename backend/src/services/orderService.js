import mongoose from 'mongoose';
import { Order } from '../models/Order.js';
import { Restaurant } from '../models/Restaurant.js';
import { MenuItem } from '../models/MenuItem.js';
import { HttpError } from '../utils/HttpError.js';
export async function createOrder({customer,restaurantId,items,deliveryAddress,deliveryCoordinates}) {
  if(!Array.isArray(items)||!items.length) throw new HttpError(400,'Add at least one item.');
  if(!mongoose.isValidObjectId(restaurantId)) throw new HttpError(400,'Invalid restaurant id.');
  const restaurant=await Restaurant.findOne({_id:restaurantId,isOpen:true});
  if(!restaurant) throw new HttpError(400,'Restaurant unavailable.');
  const lines=[];
  for(const row of items) {
    const item=await MenuItem.findOne({_id:row.menuItemId,restaurant:restaurantId,isAvailable:true});
    const qty=Number(row.quantity);
    if(!item||!Number.isInteger(qty)||qty<1||qty>20) throw new HttpError(400,'Invalid or unavailable menu item.');
    lines.push({menuItem:item._id,name:item.name,quantity:qty,unitPrice:item.price,lineTotal:item.price*qty});
  }
  const subtotal=lines.reduce((sum,x)=>sum+x.lineTotal,0);
  const coords=Array.isArray(deliveryCoordinates)&&deliveryCoordinates.length===2?deliveryCoordinates.map(Number):[0,0];
  const deliveryFee=subtotal>=499?0:30;
  return Order.create({customer,restaurant:restaurantId,items:lines,subtotal,discount:0,deliveryFee,total:subtotal+deliveryFee,deliveryAddress,deliveryLocation:{type:'Point',coordinates:coords},status:'pending_payment'});
}
