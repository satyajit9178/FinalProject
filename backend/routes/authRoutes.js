const express = require('express');
const { register, login } = require('../controllers/authController');
const router = express.Router();

// Defines the /register and /login endpoints
router.post('/register', register);
router.post('/login', login);

module.exports = router;