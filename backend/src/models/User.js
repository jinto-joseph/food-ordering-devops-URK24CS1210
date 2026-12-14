import mongoose from 'mongoose';
const schema = new mongoose.Schema({
  name: { type: String, required: true, trim: true, maxlength: 80 },
  email: { type: String, required: true, unique: true, lowercase: true, trim: true },
  passwordHash: { type: String, required: true, select: false },
  phone: String,
  role: { type: String, enum: ['customer','restaurant_owner','delivery_partner'], required: true },
  isActive: { type: Boolean, default: true },
  loyaltyPoints: { type: Number, default: 0, min: 0 },
  deliveryProfile: {
    isAvailable: { type: Boolean, default: false },
    location: { type: { type: String, enum: ['Point'], default: 'Point' }, coordinates: { type: [Number], default: [0,0] } },
    lastLocationUpdate: Date
  }
}, { timestamps: true });
schema.index({ 'deliveryProfile.location': '2dsphere' });
export const User = mongoose.model('User', schema);
