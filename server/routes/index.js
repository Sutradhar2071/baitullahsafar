const express = require('express');
const router = express.Router();
const { protect, adminOnly } = require('../middleware/auth');
const { upload } = require('../config/cloudinary');
const asyncHandler = require('express-async-handler');

const { login, getMe, seedAdmin } = require('../controllers/authController');
const createCRUD = require('../controllers/crudController');
const blogCtrl = require('../controllers/blogController');
const contactCtrl = require('../controllers/contactController');

const HajjPackage = require('../models/HajjPackage');
const UmrahPackage = require('../models/UmrahPackage');
const ChinaVisa = require('../models/ChinaVisa');
const AirTicket = require('../models/AirTicket');

// ─── AUTH ────────────────────────────────────────────────
router.post('/auth/login', asyncHandler(login));
router.get('/auth/me', protect, asyncHandler(getMe));
router.post('/auth/seed', asyncHandler(seedAdmin));

// ─── HAJJ PACKAGES ────────────────────────────────────────
const hajj = createCRUD(HajjPackage, 'Hajj Package');
router.get('/hajj', asyncHandler(hajj.getAll));
router.get('/hajj/all', protect, adminOnly, asyncHandler(hajj.getAllAdmin));
router.get('/hajj/:slug', asyncHandler(hajj.getOne));
router.post('/hajj', protect, adminOnly, upload.single('image'), asyncHandler(hajj.create));
router.put('/hajj/:id', protect, adminOnly, upload.single('image'), asyncHandler(hajj.update));
router.delete('/hajj/:id', protect, adminOnly, asyncHandler(hajj.remove));

// ─── UMRAH PACKAGES ───────────────────────────────────────
const umrah = createCRUD(UmrahPackage, 'Umrah Package');
router.get('/umrah', asyncHandler(umrah.getAll));
router.get('/umrah/all', protect, adminOnly, asyncHandler(umrah.getAllAdmin));
router.get('/umrah/:slug', asyncHandler(umrah.getOne));
router.post('/umrah', protect, adminOnly, upload.single('image'), asyncHandler(umrah.create));
router.put('/umrah/:id', protect, adminOnly, upload.single('image'), asyncHandler(umrah.update));
router.delete('/umrah/:id', protect, adminOnly, asyncHandler(umrah.remove));

// ─── CHINA VISA ───────────────────────────────────────────
const visa = createCRUD(ChinaVisa, 'China Visa');
router.get('/china-visa', asyncHandler(visa.getAll));
router.get('/china-visa/all', protect, adminOnly, asyncHandler(visa.getAllAdmin));
router.get('/china-visa/:slug', asyncHandler(visa.getOne));
router.post('/china-visa', protect, adminOnly, upload.single('image'), asyncHandler(visa.create));
router.put('/china-visa/:id', protect, adminOnly, upload.single('image'), asyncHandler(visa.update));
router.delete('/china-visa/:id', protect, adminOnly, asyncHandler(visa.remove));

// ─── AIR TICKETS ──────────────────────────────────────────
const ticket = createCRUD(AirTicket, 'Air Ticket');
router.get('/air-ticket', asyncHandler(ticket.getAll));
router.get('/air-ticket/all', protect, adminOnly, asyncHandler(ticket.getAllAdmin));
router.get('/air-ticket/:slug', asyncHandler(ticket.getOne));
router.post('/air-ticket', protect, adminOnly, upload.single('image'), asyncHandler(ticket.create));
router.put('/air-ticket/:id', protect, adminOnly, upload.single('image'), asyncHandler(ticket.update));
router.delete('/air-ticket/:id', protect, adminOnly, asyncHandler(ticket.remove));

// ─── BLOG ─────────────────────────────────────────────────
router.get('/blog', asyncHandler(blogCtrl.getAll));
router.get('/blog/all', protect, adminOnly, asyncHandler(blogCtrl.getAllAdmin));
router.get('/blog/:slug', asyncHandler(blogCtrl.getOne));
router.post('/blog', protect, adminOnly, upload.single('image'), asyncHandler(blogCtrl.create));
router.put('/blog/:id', protect, adminOnly, upload.single('image'), asyncHandler(blogCtrl.update));
router.delete('/blog/:id', protect, adminOnly, asyncHandler(blogCtrl.remove));

// ─── CONTACT ──────────────────────────────────────────────
router.post('/contact', asyncHandler(contactCtrl.submitContact));
router.get('/contact', protect, adminOnly, asyncHandler(contactCtrl.getAllContacts));
router.put('/contact/:id', protect, adminOnly, asyncHandler(contactCtrl.updateStatus));
router.delete('/contact/:id', protect, adminOnly, asyncHandler(contactCtrl.deleteContact));

module.exports = router;
