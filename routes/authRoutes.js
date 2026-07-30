const express = require('express');
const router = express.Router();
const { register, login, getApprovedDoctors } = require('../controllers/authController');

router.post('/register', register);
router.post('/login', login);
router.get('/doctors', getApprovedDoctors);

module.exports = router;