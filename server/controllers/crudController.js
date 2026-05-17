const slugify = require('../utils/slugify');
const { cloudinary } = require('../config/cloudinary');

// Generic controller factory for all package types
const createCRUDController = (Model, name) => {
  // GET all (public)
  const getAll = async (req, res) => {
    const { featured, limit = 20 } = req.query;
    const filter = { isActive: true };
    if (featured === 'true') filter.isFeatured = true;
    const items = await Model.find(filter).sort({ createdAt: -1 }).limit(Number(limit));
    res.json({ success: true, count: items.length, data: items });
  };

  // GET all for admin (includes inactive)
  const getAllAdmin = async (req, res) => {
    const items = await Model.find().sort({ createdAt: -1 });
    res.json({ success: true, count: items.length, data: items });
  };

  // GET single by slug (public)
  const getOne = async (req, res) => {
    const item = await Model.findOne({ slug: req.params.slug, isActive: true });
    if (!item) return res.status(404).json({ success: false, message: `${name} not found` });
    res.json({ success: true, data: item });
  };

  // CREATE (admin)
  const create = async (req, res) => {
    const data = { ...req.body };
    data.slug = slugify(data.title);
    if (req.file) {
      data.image = req.file.path;
      data.imagePublicId = req.file.filename;
    }
    if (data.includes && typeof data.includes === 'string') data.includes = JSON.parse(data.includes);
    if (data.excludes && typeof data.excludes === 'string') data.excludes = JSON.parse(data.excludes);
    if (data.requirements && typeof data.requirements === 'string') data.requirements = JSON.parse(data.requirements);
    if (data.itinerary && typeof data.itinerary === 'string') data.itinerary = JSON.parse(data.itinerary);

    const item = await Model.create(data);
    res.status(201).json({ success: true, data: item });
  };

  // UPDATE (admin)
  const update = async (req, res) => {
    let item = await Model.findById(req.params.id);
    if (!item) return res.status(404).json({ success: false, message: `${name} not found` });

    const data = { ...req.body };
    if (data.title) data.slug = slugify(data.title);
    if (req.file) {
      // Delete old image from cloudinary
      if (item.imagePublicId) await cloudinary.uploader.destroy(item.imagePublicId);
      data.image = req.file.path;
      data.imagePublicId = req.file.filename;
    }
    if (data.includes && typeof data.includes === 'string') data.includes = JSON.parse(data.includes);
    if (data.excludes && typeof data.excludes === 'string') data.excludes = JSON.parse(data.excludes);
    if (data.requirements && typeof data.requirements === 'string') data.requirements = JSON.parse(data.requirements);
    if (data.itinerary && typeof data.itinerary === 'string') data.itinerary = JSON.parse(data.itinerary);

    item = await Model.findByIdAndUpdate(req.params.id, data, { new: true, runValidators: true });
    res.json({ success: true, data: item });
  };

  // DELETE (admin)
  const remove = async (req, res) => {
    const item = await Model.findById(req.params.id);
    if (!item) return res.status(404).json({ success: false, message: `${name} not found` });
    if (item.imagePublicId) await cloudinary.uploader.destroy(item.imagePublicId);
    await item.deleteOne();
    res.json({ success: true, message: `${name} deleted` });
  };

  return { getAll, getAllAdmin, getOne, create, update, remove };
};

module.exports = createCRUDController;
