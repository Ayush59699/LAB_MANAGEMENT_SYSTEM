const User = require('../models/User');

module.exports = async function (req, res, next) {
  const userId = req.header('user-id');

  if (!userId) {
    return res.status(401).json({ msg: 'No authentication identifier, authorization denied' });
  }

  try {
    const user = await User.findById(userId);
    if (!user) {
      return res.status(401).json({ msg: 'User is not valid' });
    }
    // Attach user to req object for next handlers
    req.user = { id: user._id.toString(), role: user.role };
    next();
  } catch (err) {
    res.status(500).json({ msg: 'Server error in auth middleware' });
  }
};
