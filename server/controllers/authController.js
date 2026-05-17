const jwt = require('jsonwebtoken');
const User = require('../models/User');

const generateToken = (id) => {
  return jwt.sign({ id }, process.env.JWT_SECRET, { expiresIn: process.env.JWT_EXPIRE });
};

// @desc    Login admin
// POST /api/auth/login
const login = async (req, res) => {
  const { email, password } = req.body;
  if (!email || !password)
    return res.status(400).json({ success: false, message: 'Please enter email and password' });

  const user = await User.findOne({ email });
  if (!user || !(await user.matchPassword(password)))
    return res.status(401).json({ success: false, message: 'Invalid credentials' });

  if (!user.isActive)
    return res.status(401).json({ success: false, message: 'Account deactivated' });

  res.json({
    success: true,
    token: generateToken(user._id),
    user: { id: user._id, name: user.name, email: user.email, role: user.role },
  });
};

// @desc    Get logged in user profile
// GET /api/auth/me
const getMe = async (req, res) => {
  res.json({ success: true, user: req.user });
};

// @desc    Seed first superadmin (run once)
// POST /api/auth/seed
const seedAdmin = async (req, res) => {
  const count = await User.countDocuments();
  if (count > 0)
    return res.status(400).json({ success: false, message: 'Admin already exists' });

  const admin = await User.create({
    name: 'Super Admin',
    email: 'admin@baitullahsafar.com',
    password: 'admin123456',
    role: 'superadmin',
  });

  res.status(201).json({
    success: true,
    message: 'Admin created! Change your password immediately.',
    credentials: { email: admin.email, password: 'admin123456' },
  });
};

module.exports = { login, getMe, seedAdmin };
