const User = require('../models/User');

exports.register = async (req, res) => {
  const { name, vitId, email, password, role, department } = req.body;
  console.log(`[Auth Register] Attempting to register vitId: ${vitId}, email: ${email}`);
  
  try {
    let user = await User.findOne({ $or: [{ email }, { vitId }] });

    if (user) {
      console.log(`[Auth Register] Failed: User ${vitId} already exists`);
      return res.status(400).json({ msg: 'User already exists' });
    }

    user = new User({
      name,
      vitId,
      email,
      password, // Stored as plain text per user request
      role: role || 'student',
      department
    });

    await user.save();
    console.log(`[Auth Register] Success: User ${vitId} registered.`);

    // Return the user ID instead of a token
    res.json({ userId: user._id, role: user.role });
  } catch (err) {
    console.error(`[Auth Register] Server Error:`, err.message);
    res.status(500).send('Server error');
  }
};

exports.login = async (req, res) => {
  const { vitId, password } = req.body;
  console.log(`\n========= LOGIN ATTEMPT =========`);
  console.log(`[Auth Login] Receiving login request for VIT ID: ${vitId}`);

  try {
    const user = await User.findOne({ vitId });

    if (!user) {
      console.log(`[Auth Login] FAILED: User not found! Check if the Seeder was run or if VIT ID is correct.`);
      return res.status(400).json({ msg: 'Invalid Credentials (User not found)' });
    }

    if (user.status === 'inactive') {
        console.log(`[Auth Login] FAILED: Account is inactive!`);
        return res.status(400).json({ msg: 'Account is inactive' });
    }

    // Direct plain-text comparison (no bcrypt)
    if (password !== user.password) {
      console.log(`[Auth Login] FAILED: Passwords do not match for user ${vitId}. Provided: "${password}", Expected: "${user.password}"`);
      return res.status(400).json({ msg: 'Invalid Credentials (Password mismatch)' });
    }

    console.log(`[Auth Login] SUCCESS: User ${user.vitId} (${user.role}) logged in successfully.`);
    console.log(`=================================\n`);
    
    // Return User ID to the frontend to use as the session identifier
    res.json({ userId: user._id, role: user.role });
  } catch (err) {
    console.error(`[Auth Login] Server Error:`, err.message);
    res.status(500).send('Server error');
  }
};

exports.getMe = async (req, res) => {
  try {
    // req.user is set by the simplified auth.js middleware
    const user = await User.findById(req.user.id);
    res.json(user);
  } catch (err) {
    console.error(`[Auth GetMe] Error:`, err.message);
    res.status(500).send('Server Error');
  }
};

exports.updateProfile = async (req, res) => {
    const { name, email, department } = req.body;
    try {
        const user = await User.findById(req.user.id);
        if(name) user.name = name;
        if(email) user.email = email;
        if(department) user.department = department;
        await user.save();
        res.json(user);
    } catch(err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
}
