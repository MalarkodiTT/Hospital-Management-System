const express = require('express');
const dotenv = require('dotenv');
const cors = require('cors');
const bcrypt = require('bcryptjs');
const connectDB = require('./config/db');

// Models
const User = require('./models/User');
const Appointment = require('./models/Appointment');
const HospitalResource = require('./models/HospitalResource');
const Vaccine = require('./models/Vaccine');
const Insurance = require('./models/Insurance');
const Feedback = require('./models/Feedback');
const Prescription = require('./models/Prescription');

dotenv.config();
connectDB();

const app = express();
app.use(cors());
app.use(express.json());
app.use(express.static('public'));

// Seed Initial Data
const seedResources = async () => {
  const count = await HospitalResource.countDocuments();
  if (count === 0) {
    await HospitalResource.create({
      beds: [
        { ward: 'Emergency ICU', available: 2, status: 'Critical' },
        { ward: 'General Ward', available: 18, status: 'Available' },
        { ward: 'Pediatric Ward', available: 5, status: 'Moderate' }
      ],
      bloodBank: [
        { group: 'O Positive (O+)', units: 14, availability: 'Sufficient' },
        { group: 'O Negative (O-)', units: 4, availability: 'Low Reserve' },
        { group: 'AB Positive (AB+)', units: 8, availability: 'Available' }
      ],
      pharmacy: [
        { name: 'Paracetamol 650mg', stock: 450, category: 'Analgesic' },
        { name: 'Amoxicillin 500mg', stock: 120, category: 'Antibiotic' },
        { name: 'Cetirizine 10mg', stock: 300, category: 'Antihistamine' }
      ]
    });
  }
  const adminExists = await User.findOne({ role: 'admin' });
  if (!adminExists) {
    const hashedPassword = await bcrypt.hash('admin123', 10);
    await User.create({
      name: 'Super Admin',
      email: 'admin@healthcare.com',
      password: hashedPassword,
      role: 'admin',
      isApproved: true
    });
  }
};
seedResources();

// --- API ENDPOINTS ---


// Save Prescription API Route
app.post('/api/prescriptions', async (req, res) => {
  try {
    const { patientName, doctorName, medicines, notes } = req.body;
    
    const newPrescription = new Prescription({
      patientName,
      doctorName,
      medicines,
      notes
    });

    await newPrescription.save();
    res.status(201).json({ message: 'Prescription Saved Successfully!' });
  } catch (err) {
    console.error('Prescription Save Error:', err);
    res.status(500).json({ message: 'Failed to save prescription', error: err.message });
  }
});

// Get All Prescriptions API Route (Patient fetch panna)
app.get('/api/prescriptions', async (req, res) => {
  try {
    const prescriptions = await Prescription.find().sort({ date: -1 });
    res.json(prescriptions);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Auth
app.post('/api/auth/register', async (req, res) => {
  try {
    const { name, email, password, role, specialization } = req.body;
    let user = await User.findOne({ email });
    if (user) return res.status(400).json({ message: 'User already exists' });

    const hashedPassword = await bcrypt.hash(password, 10);
    user = new User({ name, email, password: hashedPassword, role, specialization });
    await user.save();

    if (role === 'doctor') {
      return res.status(201).json({ message: 'Doctor registered! Waiting for Admin Approval.' });
    }
    res.status(201).json({ message: 'Registration Successful!' });
  } catch (err) { res.status(500).json({ message: err.message }); }
});

app.post('/api/auth/login', async (req, res) => {
  try {
    const { email, password } = req.body;
    const user = await User.findOne({ email });
    if (!user) return res.status(400).json({ message: 'Invalid Email/Password' });

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) return res.status(400).json({ message: 'Invalid Email/Password' });

    if (user.role === 'doctor' && !user.isApproved) {
      return res.status(403).json({ message: 'Doctor account pending Admin approval!' });
    }

    res.json({ user });
  } catch (err) { res.status(500).json({ message: err.message }); }
});

app.get('/api/doctors', async (req, res) => {
  const doctors = await User.find({ role: 'doctor', isApproved: true });
  res.json(doctors);
});

// Appointments & Doctor Call System
app.post('/api/appointments/book', async (req, res) => {
  try {
    const { patientId, patientName, doctorId, doctorName, department, date, slot, priority } = req.body;
    const count = await Appointment.countDocuments();
    const tokenNumber = count + 101;

    const appt = new Appointment({ tokenNumber, patientId, patientName, doctorId, doctorName, department, date, slot, priority });
    await appt.save();
    res.status(201).json({ message: `Booked! Token #${tokenNumber}`, appt });
  } catch (err) { res.status(500).json({ message: err.message }); }
});

app.get('/api/appointments/queue', async (req, res) => {
  const queue = await Appointment.find().sort({ createdAt: -1 });
  res.json(queue);
});

// Doctor Call Patient (Status Update to "In Consultation")
app.put('/api/appointments/call/:id', async (req, res) => {
  await Appointment.findByIdAndUpdate(req.params.id, { status: 'In Consultation' });
  res.json({ message: 'Patient Called for Consultation!' });
});

// Doctor Write Prescription
app.post('/api/prescriptions', async (req, res) => {
  const pres = new Prescription(req.body);
  await pres.save();
  res.status(201).json({ message: 'Prescription Saved Successfully!' });
});

// Insurance Claim & Feedback FIX
app.post('/api/insurance/claim', async (req, res) => {
  try {
    const claim = new Insurance(req.body);
    await claim.save();
    res.status(201).json({ message: 'Insurance Claim Submitted Successfully!' });
  } catch (err) { res.status(500).json({ message: err.message }); }
});

app.post('/api/feedback', async (req, res) => {
  try {
    const fb = new Feedback(req.body);
    await fb.save();
    res.status(201).json({ message: 'Feedback & Rating Submitted!' });
  } catch (err) { res.status(500).json({ message: err.message }); }
});

// Resources (Beds, Blood Bank & Pharmacy)
app.get('/api/resources', async (req, res) => {
  const resources = await HospitalResource.findOne();
  res.json(resources);
});

// Admin Update Resource Stocks
app.put('/api/admin/resources/update', async (req, res) => {
  const { beds, bloodBank } = req.body;
  await HospitalResource.updateOne({}, { beds, bloodBank });
  res.json({ message: 'Hospital Resources Updated!' });
});

// Admin Doctor Approval & Analytics
app.get('/api/admin/pending-doctors', async (req, res) => {
  const pending = await User.find({ role: 'doctor', isApproved: false });
  res.json(pending);
});

app.put('/api/admin/approve-doctor/:id', async (req, res) => {
  await User.findByIdAndUpdate(req.params.id, { isApproved: true });
  res.json({ message: 'Doctor Approved!' });
});

app.get('/api/admin/insurance-claims', async (req, res) => {
  const claims = await Insurance.find();
  res.json(claims);
});

app.put('/api/admin/insurance/approve/:id', async (req, res) => {
  await Insurance.findByIdAndUpdate(req.params.id, { status: 'Approved' });
  res.json({ message: 'Claim Approved!' });
});

app.get('/api/admin/analytics', async (req, res) => {
  const totalPatients = await User.countDocuments({ role: 'patient' });
  const totalDoctors = await User.countDocuments({ role: 'doctor', isApproved: true });
  const totalAppointments = await Appointment.countDocuments();
  const revenue = totalAppointments * 500; // Rs. 500 per Consultation
  res.json({ totalPatients, totalDoctors, totalAppointments, revenue });
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`🚀 Server running on http://localhost:${PORT}`));
