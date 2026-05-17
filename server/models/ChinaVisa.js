const mongoose = require('mongoose');

const chinaVisaSchema = new mongoose.Schema({
  title: { type: String, required: true },
  slug: { type: String, required: true, unique: true },
  image: { type: String, required: true },
  imagePublicId: { type: String },
  price: { type: Number, required: true },
  processingTime: { type: String, required: true }, // e.g. "5-7 Working Days"
  visaType: {
    type: String,
    enum: ['tourist', 'business', 'student', 'transit', 'work'],
    default: 'tourist'
  },
  validity: { type: String }, // e.g. "30 Days / 60 Days"
  description: { type: String, required: true },
  requirements: [{ type: String }],
  isActive: { type: Boolean, default: true },
  isFeatured: { type: Boolean, default: false },
}, { timestamps: true });

module.exports = mongoose.model('ChinaVisa', chinaVisaSchema);
