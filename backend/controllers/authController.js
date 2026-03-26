const jwt = require('jsonwebtoken');
const User = require('../models/User');
const bcrypt = require('bcryptjs');

const JWT_SECRET = process.env.JWT_SECRET || 'leathercraft-secret';

const signToken = (id) =>
  jwt.sign({ id }, JWT_SECRET, {
    expiresIn: '7d',
  });

exports.signup = async (req, res) => {
  try {
    const { name, email, password, phone } = req.body;
    if (!name || !email || !password) {
      return res
        .status(400)
        .json({ message: 'Name, email and password are required' });
    }
    const existing = await User.findOne({ email });
    if (existing) {
      return res.status(400).json({ message: 'Email already registered' });
    }
    
    // Hash password manually
    const hashedPassword = await bcrypt.hash(password, 10);
    
    const user = await User.create({ name, email, password: hashedPassword, phone });
    const token = signToken(user._id);
    res.json({
      token,
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        phone: user.phone,
        role: user.role,
      },
    });
  } catch (error) {
    console.error('Signup error:', error);
    res.status(500).json({ message: 'Signup failed: ' + error.message });
  }
};

exports.login = async (req, res) => {
  try {
    const { email, password, name, phone } = req.body;
    if (!email || !password) {
      return res
        .status(400)
        .json({ message: 'Email and password are required' });
    }

    let user = await User.findOne({ email });
    if (!user) {
      // if user not found, create on first login to match frontend behaviour
      try {
        // Hash password manually
        const hashedPassword = await bcrypt.hash(password, 10);
        
        user = await User.create({
          name: name || 'User',
          email,
          password: hashedPassword,
          phone,
        });
      } catch (createError) {
        console.error('User creation error:', createError);
        return res.status(400).json({ message: 'Failed to create user: ' + createError.message });
      }
    } else {
      const match = await user.comparePassword(password);
      if (!match) {
        return res.status(400).json({ message: 'Invalid credentials' });
      }
    }

    const token = signToken(user._id);
    res.json({
      token,
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        phone: user.phone,
        role: user.role,
      },
    });
  } catch (error) {
    console.error('Login error:', error);
    res.status(500).json({ message: 'Login failed: ' + error.message });
  }
};

// admin login (dev-friendly): creates admin on first login
exports.adminLogin = async (req, res) => {
  try {
    const { email, password } = req.body;
    if (!email || !password) {
      return res
        .status(400)
        .json({ message: 'Email and password are required' });
    }

    let admin = await User.findOne({ email, role: 'admin' });
    if (!admin) {
      admin = await User.create({
        name: 'LeatherCraft Admin',
        email,
        password,
        role: 'admin',
      });
    } else {
      const match = await admin.comparePassword(password);
      if (!match) {
        return res.status(400).json({ message: 'Invalid admin credentials' });
      }
    }

    const token = signToken(admin._id);
    res.json({
      token,
      user: {
        id: admin._id,
        name: admin.name,
        email: admin.email,
        role: admin.role,
      },
    });
  } catch (_err) {
    res.status(500).json({ message: 'Admin login failed' });
  }
};

exports.me = async (req, res) => {
  res.json(req.user);
};

