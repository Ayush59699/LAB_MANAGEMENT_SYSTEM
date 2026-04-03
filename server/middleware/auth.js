const User = require('../models/User');

module.exports = async function(req, res, next) {
  // Get user id from header (No JWT as requested)
  const userId = req.header('user-id');
  console.log(`[Auth Middleware] Incoming request from userId: ${userId}`);

  // Check if not token
  if (!userId) {
    console.log('[Auth Middleware] Blocked: No user-id header provided.');
    return res.status(401).json({ msg: 'No authentication identifier, authorization denied' });
  }

  try {
    const user = await User.findById(userId);
    if (!user) {
        console.log(`[Auth Middleware] Blocked: User ID ${userId} not found in database.`);
        return res.status(401).json({ msg: 'User is not valid' });
    }
    
    // Attach user to req object for next handlers
    req.user = { id: user._id.toString(), role: user.role };
    next();
  } catch (err) {
    console.error('[Auth Middleware] Error:', err.message);
    res.status(500).json({ msg: 'Server error in auth middleware' });
  }
};
