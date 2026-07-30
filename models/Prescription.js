const mongoose = require('mongoose');

const PrescriptionSchema = new mongoose.Schema({
  patientName: { type: String, required: true },
  doctorName: { type: String, required: true },
  medicines: { type: String, required: true },
  notes: { type: String },
  date: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Prescription', PrescriptionSchema);