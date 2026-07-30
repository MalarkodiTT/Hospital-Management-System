const mongoose = require('mongoose');

const AppointmentSchema = new mongoose.Schema({
  tokenNumber: { type: Number, required: true },
  patientId: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  patientName: { type: String, required: true },
  doctorId: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  doctorName: { type: String, required: true },
  department: { type: String, required: true },
  date: { type: String, required: true },
  slot: { type: String, required: true },
  priority: { type: String, default: 'Normal' }, // Normal, Emergency, Senior Citizens, Pregnant
  status: { type: String, enum: ['Waiting', 'In Consultation', 'Completed'], default: 'Waiting' },
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Appointment', AppointmentSchema);