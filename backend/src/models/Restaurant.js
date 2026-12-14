import mongoose from 'mongoose';
const schema = new mongoose.Schema({
  owner: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true, index: true },
  name: { type: String, required: true, trim: true }, description: String, cuisine: [String],
  address: { type: String, required: true },
  location: { type: { type: String, enum: ['Point'], default: 'Point' }, coordinates: { type: [Number], required: true } },
  imageUrl: String, isOpen: { type: Boolean, default: true },
  averageRating: { type: Number, default: 0, min: 0, max: 5 }
}, { timestamps: true });
schema.index({ location: '2dsphere' });
export const Restaurant = mongoose.model('Restaurant', schema);
