import mongoose from 'mongoose';
const schema = new mongoose.Schema({
  order: { type: mongoose.Schema.Types.ObjectId, ref: 'Order', required: true, unique: true },
  customer: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  amount: { type: Number, required: true, min: 0 }, provider: { type: String, default: 'simulation' },
  status: { type: String, enum: ['success','failed'], required: true },
  reference: { type: String, required: true, unique: true }
}, { timestamps: true });
export const Payment = mongoose.model('Payment', schema);
