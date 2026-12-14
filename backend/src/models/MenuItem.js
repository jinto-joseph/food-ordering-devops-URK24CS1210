import mongoose from 'mongoose';
const schema = new mongoose.Schema({
  restaurant: { type: mongoose.Schema.Types.ObjectId, ref: 'Restaurant', required: true, index: true },
  name: { type: String, required: true }, description: String, category: { type: String, default: 'Other' },
  price: { type: Number, required: true, min: 0 }, imageUrl: String,
  isAvailable: { type: Boolean, default: true }, isVegetarian: { type: Boolean, default: false },
  preparationTimeMinutes: { type: Number, default: 20, min: 1 }
}, { timestamps: true });
export const MenuItem = mongoose.model('MenuItem', schema);
