const User = require('../models/Us6er');

exports.register = async (req, res) => {

  const { name, vitId, email, password, role, department } = req.body;
  try {
    let user = await User.findOne({ $or: [{ email }, { vitId }] });
    if (user) {
      return res.status(400).json({ msg: 'User already exists' });
    }

    user = new User({
      name,
      vitId,
      email,
      password,
      role: role || 'student',
      department
    });

    await user.save();
    console.log(`Success: User ${vitId} registered.`);
    res.json({ userId: user._id, role: user.role });
  }
  catch (err) {
    console.error(`Server Error:`, err.message);
    res.status(500).send('Server error');
  }
};

exports.login = async (req, res) => {

  const { vitId, password } = req.body;
  console.log(`Receiving login request for VIT ID: ${vitId}`);

  try {
    const user = await User.findOne({ vitId });
    if (!user) {
      console.log(`  FAILED: User not found! Check if the Seeder was run or if VIT ID is correct.`);
      return res.status(400).json({ msg: 'Invalid Credentials (User not found)' });
    }

    if (user.status === 'inactive') {
      console.log(`  FAILED: Account is inactive!`);
      return res.status(400).json({ msg: 'Account is inactive' });
    }

    if (password !== user.password) {
      console.log(`  FAILED: Passwords do not match for user ${vitId}. Provided: "${password}", Expected: "${user.password}"`);
      return res.status(400).json({ msg: 'Invalid Credentials (Password mismatch)' });
    }

    console.log(`  SUCCESS: User ${user.vitId} (${user.role}) logged in successfully.`);
    res.json({ userId: user._id, role: user.role });
  }
  catch (err) {
    console.error(`  Server Error:`, err.message);
    res.status(500).send('Server error');
  }
};

exports.getMe = async (req, res) => { //sends user object
  try {
    const uid = req.user.id;
    const user = await User.findById(uid);
    res.json(user);
  }
  catch (err) {
    console.error(`Error:`, err.message);
    res.status(500).send('Server Error');
  }
};

exports.updateProfile = async (req, res) => {
  const { name, email, department } = req.body;

  try {
    const user = await User.findById(req.user.id);
    if (name)
      user.name = name;
    if (email)
      user.email = email;
    if (department)
      user.department = department;

    await user.save();
    res.json(user);
  }
  catch (err) {
    console.error(err.message);
    res.status(500).send('Server Error');
  }
}
