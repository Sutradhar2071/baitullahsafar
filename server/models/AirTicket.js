const mongoose = require('mongoose');

const airTicketSchema = new mongoose.Schema({
  title: { type: String, required: true },
  slug: { type: String, required: true, unique: true },
  image: { type: String, required: true },
  imagePublicId: { type: String },
  route: { type: String, required: true }, // e.g. "Dhaka - Jeddah"
  airline: { type: String, required: true },
  price: { type: Number, required: true }, // starting price
  classType: {
    type: String,
    enum: ['economy', 'business', 'first'],
    default: 'economy'
  },
  description: { type: String, required: true },
  isActive: { type: Boolean, default: true },
  isFeatured: { type: Boolean, default: false },
}, { timestamps: true });

module.exports = mongoose.model('AirTicket', airTicketSchema);
