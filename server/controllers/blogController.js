const Blog = require('../models/Blog');
const slugify = require('../utils/slugify');
const { cloudinary } = require('../config/cloudinary');

// GET all published blogs (public)
const getAll = async (req, res) => {
  const { category, limit = 20 } = req.query;
  const filter = { isPublished: true };
  if (category) filter.category = category;
  const blogs = await Blog.find(filter).sort({ createdAt: -1 }).limit(Number(limit));
  res.json({ success: true, count: blogs.length, data: blogs });
};

// GET all for admin
const getAllAdmin = async (req, res) => {
  const blogs = await Blog.find().sort({ createdAt: -1 });
  res.json({ success: true, count: blogs.length, data: blogs });
};

// GET single blog by slug (public)
const getOne = async (req, res) => {
  const blog = await Blog.findOneAndUpdate(
    { slug: req.params.slug, isPublished: true },
    { $inc: { views: 1 } },
    { new: true }
  );
  if (!blog) return res.status(404).json({ success: false, message: 'Blog not found' });
  res.json({ success: true, data: blog });
};

// CREATE (admin)
const create = async (req, res) => {
  const data = { ...req.body };
  data.slug = slugify(data.title);
  if (req.file) {
    data.image = req.file.path;
    data.imagePublicId = req.file.filename;
  }
  if (data.tags && typeof data.tags === 'string') data.tags = JSON.parse(data.tags);
  const blog = await Blog.create(data);
  res.status(201).json({ success: true, data: blog });
};

// UPDATE (admin)
const update = async (req, res) => {
  let blog = await Blog.findById(req.params.id);
  if (!blog) return res.status(404).json({ success: false, message: 'Blog not found' });

  const data = { ...req.body };
  if (data.title) data.slug = slugify(data.title);
  if (req.file) {
    if (blog.imagePublicId) await cloudinary.uploader.destroy(blog.imagePublicId);
    data.image = req.file.path;
    data.imagePublicId = req.file.filename;
  }
  if (data.tags && typeof data.tags === 'string') data.tags = JSON.parse(data.tags);
  blog = await Blog.findByIdAndUpdate(req.params.id, data, { new: true, runValidators: true });
  res.json({ success: true, data: blog });
};

// DELETE (admin)
const remove = async (req, res) => {
  const blog = await Blog.findById(req.params.id);
  if (!blog) return res.status(404).json({ success: false, message: 'Blog not found' });
  if (blog.imagePublicId) await cloudinary.uploader.destroy(blog.imagePublicId);
  await blog.deleteOne();
  res.json({ success: true, message: 'Blog deleted' });
};

module.exports = { getAll, getAllAdmin, getOne, create, update, remove };
