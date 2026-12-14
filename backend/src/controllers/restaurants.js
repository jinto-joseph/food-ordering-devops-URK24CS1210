import { Restaurant } from '../models/Restaurant.js';
import { MenuItem } from '../models/MenuItem.js';
import { HttpError } from '../utils/HttpError.js';
export async function list(req,res) { const restaurants=await Restaurant.find({isOpen:true}).sort({name:1}); res.json({success:true,data:{restaurants}}); }
export async function create(req,res) {
  const {name,address,coordinates}=req.body;
  if(!name||!address||!Array.isArray(coordinates)||coordinates.length!==2) throw new HttpError(400,'Name, address and [longitude, latitude] coordinates are required.');
  const restaurant=await Restaurant.create({...req.body,owner:req.user._id,location:{type:'Point',coordinates:coordinates.map(Number)}});
  res.status(201).json({success:true,data:{restaurant}});
}
export async function menu(req,res) {
  const restaurant=await Restaurant.findById(req.params.restaurantId);
  if(!restaurant) throw new HttpError(404,'Restaurant not found.');
  const menuItems=await MenuItem.find({restaurant:restaurant._id,isAvailable:true});
  res.json({success:true,data:{menuItems}});
}
export async function addItem(req,res) {
  const restaurant=await Restaurant.findOne({_id:req.params.restaurantId,owner:req.user._id});
  if(!restaurant) throw new HttpError(404,'Restaurant not found for this owner.');
  if(!req.body.name||req.body.price===undefined) throw new HttpError(400,'Name and price are required.');
  const menuItem=await MenuItem.create({...req.body,restaurant:restaurant._id});
  res.status(201).json({success:true,data:{menuItem}});
}
