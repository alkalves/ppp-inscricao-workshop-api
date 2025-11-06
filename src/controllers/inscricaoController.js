const { inscrever, listarInscricoesPorParticipante, listarTodasInscricoes } = require('../service/inscricaoService');

exports.inscrever = async (req, res) => {
  try {
    const nova = await inscrever(req.body);
    res.status(201).json(nova);
  } catch (e) {
    res.status(400).json({ message: e.message });
  }
};

exports.listarPorParticipante = (req, res) => {
  const { participanteId } = req.params;
  res.json(listarInscricoesPorParticipante(participanteId));
};

exports.listarTodas = (req, res) => {
  res.json(listarTodasInscricoes());
};