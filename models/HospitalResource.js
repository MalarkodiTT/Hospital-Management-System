const mongoose = require('mongoose');

const ResourceSchema = new mongoose.Schema({
  beds: [
    { ward: String, available: Number, status: String }
  ],
  bloodBank: [
    { group: String, units: Number, availability: String }
  ],
  pharmacy: [
    { name: String, stock: Number, category: String }
  ]
});

module.exports = mongoose.model('HospitalResource', ResourceSchema);