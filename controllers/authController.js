const User = require('../models/User');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

// Register Controller
exports.register = async (req, res) => {
  try {
    const { name, email, password, role, specialization } = req.body;

    let user = await User.findOne({ email });
    if (user) return res.status(400).json({ message: 'User already exists!' });

    const hashedPassword = await bcrypt.hash(password, 10);

    user = new User({
      name,
      email,
      password: hashedPassword,
      role,
      specialization: role === 'doctor' ? specialization : undefined,
      isApproved: role === 'doctor' ? false : true // Doctor Request Admin Approval
    });

    await user.save();

    if (role === 'doctor') {
      return res.status(201).json({ 
        message: 'Doctor registration request sent to Admin for approval!' 
      });
    }

    res.status(201).json({ message: 'Registration Successful! Please Login.' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// Login Controller
exports.login = async (req, res) => {
  try {
    const { email, password } = req.body;

    const user = await User.findOne({ email });
    if (!user) return res.status(400).json({ message: 'Invalid Credentials!' });

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) return res.status(400).json({ message: 'Invalid Credentials!' });

    // Doctor Approval Check
    if (user.role === 'doctor' && !user.isApproved) {
      return res.status(403).json({ 
        message: 'Your account is pending Admin Approval! Please wait for admin to accept.' 
      });
    }

    const token = jwt.sign({ id: user._id, role: user.role }, process.env.JWT_SECRET, {
      expiresIn: '1d'
    });

    res.json({
      token,
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
        specialization: user.specialization
      }
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// Get Approved Doctors List for Patients to Book
exports.getApprovedDoctors = async (req, res) => {
  try {
    const doctors = await User.find({ role: 'doctor', isApproved: true }).select('-password');
    res.json(doctors);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};