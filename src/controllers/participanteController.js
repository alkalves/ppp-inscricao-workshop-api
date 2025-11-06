const { registrarParticipante } = require('../service/participanteService');

exports.registrar = async (req, res) => {
  try {
    const novo = await registrarParticipante(req.body);
    res.status(201).json(novo);
  } catch (e) {
    res.status(400).json({ message: e.message });
  }
};