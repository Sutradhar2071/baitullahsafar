const mongoose = require('mongoose');

const blogSchema = new mongoose.Schema({
  title: { type: String, required: true },
  slug: { type: String, required: true, unique: true },
  image: { type: String, required: true },
  imagePublicId: { type: String },
  excerpt: { type: String, required: true },
  content: { type: String, required: true },
  category: {
    type: String,
    enum: ['hajj', 'umrah', 'visa', 'travel-tips', 'general'],
    default: 'general'
  },
  tags: [{ type: String }],
  author: { type: String, default: 'BaitullahSafar Team' },
  isPublished: { type: Boolean, default: false },
  views: { type: Number, default: 0 },
}, { timestamps: true });

module.exports = mongoose.model('Blog', blogSchema);
