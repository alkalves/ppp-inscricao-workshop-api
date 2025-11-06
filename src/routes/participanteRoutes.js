const express = require('express');
const router = express.Router();
const participanteController = require('../controllers/participanteController');
const { authenticateUser, login } = require('../service/authService');

router.post('/login', login('participante'));
router.post('/registrar', participanteController.registrar);

module.exports = router;