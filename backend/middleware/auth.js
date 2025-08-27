// middleware/auth.js
const jwt = require('jsonwebtoken');

/**
 * Middleware to authenticate requests using a JWT token.
 * It checks for a token in the 'x-auth-token' header, verifies it,
 * and attaches the decoded user information to the request object.
 */
module.exports = function (req, res, next) {
  // Get token from the 'x-auth-token' header
  const token = req.header('x-auth-token');

  // Check if no token is present
  if (!token) {
    // If no token, return 401 Unauthorized status with a message
    return res.status(401).json({ msg: 'No token, authorization denied' });
  }

  // Verify the token
  try {
    // Use jwt.verify to decode the token using the JWT_SECRET from environment variables
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    // Attach the decoded user payload (e.g., user ID and username) to the request object
    // This makes user information available in subsequent middleware and route handlers
    req.user = decoded.user;
    next(); // Proceed to the next middleware/route handler
  } catch (err) {
    // If token verification fails (e.g., expired or invalid token), return 401 Unauthorized
    res.status(401).json({ msg: 'Token is not valid' });
  }
};