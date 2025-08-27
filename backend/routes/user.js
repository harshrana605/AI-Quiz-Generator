// routes/user.js
const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const { getUserProfile } = require('../controllers/userController');

// @route   GET /api/users/me
// @desc    Get current user's profile
// @access  Private
router.get('/me', auth, getUserProfile);

// Add more user-related routes here (e.g., update profile, change password)

module.exports = router;