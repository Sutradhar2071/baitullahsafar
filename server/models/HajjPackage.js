const mongoose = require('mongoose');

const hajjPackageSchema = new mongoose.Schema({
  title: { type: String, required: true },
  slug: { type: String, required: true, unique: true },
  image: { type: String, required: true },
  imagePublicId: { type: String },
  price: { type: Number, required: true },
  duration: { type: String, required: true }, // e.g. "40 Days"
  category: {
    type: String,
    enum: ['economy', 'standard', 'vip', '5star', 'shifting', 'non-shifting'],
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

module.exports = mongoose.model('HajjPackage', hajjPackageSchema);
