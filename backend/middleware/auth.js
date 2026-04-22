const jwt = require('jsonwebtoken');
const User = require('../models/User');

const auth = async (req, res, next) => {
  try {
    console.log('=== AUTH MIDDLEWARE START ===');
    console.log('Request URL:', req.originalUrl);
    console.log('Request Method:', req.method);
    
    // Get token from Authorization header
    const authHeader = req.header('Authorization');
    console.log('Auth Header:', authHeader);

    if (!authHeader) {
      console.log('❌ No Authorization header');
      return res.status(401).json({ message: 'No token, authorization denied' });
    }

    // Remove 'Bearer ' prefix if it exists
    const token = authHeader.replace('Bearer ', '');
    console.log('Token extracted:', token.substring(0, 20) + '...');

    if (!token) {
      console.log('❌ Token is empty after extraction');
      return res.status(401).json({ message: 'No token, authorization denied' });
    }

    console.log('JWT_SECRET exists:', !!process.env.JWT_SECRET);

    // Verify token
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    console.log('✅ Token decoded successfully:', decoded);

    // Find user by ID
    const user = await User.findById(decoded.userId);
    console.log('User lookup result:', user ? `Found: ${user.name}` : 'Not found');

    if (!user) {
      console.log('❌ User not found in database');
      return res.status(401).json({ message: 'Token is not valid - user not found' });
    }

    req.user = user;
    console.log('✅ Auth successful for:', user.email);
    console.log('=== AUTH MIDDLEWARE END ===');
    next();
  } catch (err) {
    console.error('=== AUTH MIDDLEWARE ERROR ===');
    console.error('Error name:', err.name);
    console.error('Error message:', err.message);
    console.error('Full error:', err);
    res.status(401).json({ message: 'Token is not valid', error: err.message });
  }
};

const adminAuth = (req, res, next) => {
  if (req.user.role !== 'admin') {
    return res.status(403).json({ message: 'Access denied' });
  }
  next();
};

module.exports = { auth, adminAuth };