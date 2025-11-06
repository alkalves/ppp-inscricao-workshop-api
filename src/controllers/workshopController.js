const { criarWorkshop, listarWorkshops } = require('../service/workshopService');

exports.criar = async (req, res) => {
  try {
    const novo = await criarWorkshop(req.body);
    res.status(201).json(novo);
  } catch (e) {
    res.status(400).json({ message: e.message });
  }
};

exports.listar = (req, res) => {
  res.json(listarWorkshops());
};