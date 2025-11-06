const express = require('express');
const router = express.Router();
const inscricaoController = require('../controllers/inscricaoController');
const { authenticateUser } = require('../service/authService');

router.post('/', authenticateUser('palestrante'), inscricaoController.inscrever);
router.get('/', authenticateUser('palestrante'), inscricaoController.listarTodas);
router.get('/participante/:participanteId', authenticateUser('participante'), inscricaoController.listarPorParticipante);

module.exports = router;