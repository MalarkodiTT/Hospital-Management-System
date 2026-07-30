const express = require('express');
const router = express.Router();
const { getPendingDoctors, approveDoctor, rejectDoctor } = require('../controllers/adminController');

router.get('/pending-doctors', getPendingDoctors);
router.put('/approve-doctor/:doctorId', approveDoctor);
router.delete('/reject-doctor/:doctorId', rejectDoctor);

module.exports = router;