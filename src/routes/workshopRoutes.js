const express = require('express');
const router = express.Router();
const workshopController = require('../controllers/workshopController');
const { authenticateUser } = require('../service/authService');

router.post('/', authenticateUser('palestrante'), workshopController.criar);
router.get('/', workshopController.listar);

module.exports = router;