import mongoose from 'mongoose';
const schema = new mongoose.Schema({
  customer: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true, index: true },
  restaurant: { type: mongoose.Schema.Types.ObjectId, ref: 'Restaurant', required: true, index: true },
  deliveryPartner: { type: mongoose.Schema.Types.ObjectId, ref: 'User', default: null, index: true },
  items: [{ menuItem: { type: mongoose.Schema.Types.ObjectId, ref: 'MenuItem', required: true },
    name: String, quantity: { type: Number, min: 1 }, unitPrice: { type: Number, min: 0 }, lineTotal: { type: Number, min: 0 } }],
  subtotal: { type: Number, required: true, min: 0 }, discount: { type: Number, default: 0, min: 0 },
  deliveryFee: { type: Number, default: 0, min: 0 }, total: { type: Number, required: true, min: 0 },
  status: { type: String, enum: ['pending_payment','placed','accepted','preparing','ready_for_pickup','picked_up','delivered','cancelled'], default: 'pending_payment', index: true },
  deliveryAddress: { type: String, required: true },
  deliveryLocation: { type: { type: String, enum: ['Point'], default: 'Point' }, coordinates: { type: [Number], default: [0,0] } },
  paymentStatus: { type: String, enum: ['pending','paid','failed','refunded'], default: 'pending' },
  paymentMethod: { type: String, default: 'simulated' }, deliveredAt: Date
}, { timestamps: true });
schema.index({ deliveryLocation: '2dsphere' });
export const Order = mongoose.model('Order', schema);
