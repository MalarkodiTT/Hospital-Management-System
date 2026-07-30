const mongoose = require('mongoose');

const PharmacySchema = new mongoose.Schema({
  medicineName: { type: String, required: true, unique: true },
  category: { type: String, required: true },
  stock: { type: Number, required: true },
  unitPrice: { type: Number, required: true },
  expiryDate: String
});

module.exports = mongoose.model('Pharmacy', PharmacySchema);