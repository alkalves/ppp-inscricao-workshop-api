const express = require('express');
const router = express.Router();
const palestranteController = require('../controllers/palestranteController');
const { authenticateUser, login } = require('../service/authService');

router.post('/login', login('palestrante'));
router.post('/registrar', palestranteController.registrar);

module.exports = router;