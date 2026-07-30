const mongoose = require('mongoose');

const VaccineSchema = new mongoose.Schema({
  patientId: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  vaccineName: { type: String, required: true },
  dueDate: { type: String, required: true },
  status: { type: String, enum: ['Upcoming', 'Completed'], default: 'Upcoming' }
});

module.exports = mongoose.model('Vaccine', VaccineSchema);