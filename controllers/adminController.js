const User = require('../models/User');

// Get All Pending Doctor Requests
exports.getPendingDoctors = async (req, res) => {
  try {
    const pendingDoctors = await User.find({ role: 'doctor', isApproved: false }).select('-password');
    res.json(pendingDoctors);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// Accept / Approve Doctor Request
exports.approveDoctor = async (req, res) => {
  try {
    const { doctorId } = req.params;
    await User.findByIdAndUpdate(doctorId, { isApproved: true });
    res.json({ message: 'Doctor Approved Successfully!' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// Reject / Delete Doctor Request
exports.rejectDoctor = async (req, res) => {
  try {
    const { doctorId } = req.params;
    await User.findByIdAndDelete(doctorId);
    res.json({ message: 'Doctor Request Rejected and Removed!' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};