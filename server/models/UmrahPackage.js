const mongoose = require('mongoose');

const umrahPackageSchema = new mongoose.Schema({
  title: { type: String, required: true },
  slug: { type: String, required: true, unique: true },
  image: { type: String, required: true },
  imagePublicId: { type: String },
  price: { type: Number, required: true },
  duration: { type: String, required: true },
  category: {
    type: String,
    enum: ['economy', 'standard', 'vip', 'ramadan', 'combo'],
    default: 'standard'
  },
  description: { type: String, required: true },
  includes: [{ type: String }],
  excludes: [{ type: String }],
  itinerary: [{
    day: String,
    title: String,
    details: String
  }],
  isActive: { type: Boolean, default: true },
  isFeatured: { type: Boolean, default: false },
}, { timestamps: true });

module.exports = mongoose.model('UmrahPackage', umrahPackageSchema);
