const { palestrantes, participantes } = require('../model/db');
const jwt = require('jsonwebtoken');

const SECRET = 'supersecret';

function authenticateUser(tipo) {
  return (req, res, next) => {
    const authHeader = req.headers['authorization'];
    if (!authHeader) return res.status(401).json({ message: 'Token não fornecido' });
    const token = authHeader.split(' ')[1];
    if (!token) return res.status(401).json({ message: 'Token inválido' });
    jwt.verify(token, SECRET, (err, user) => {
      if (err) return res.status(403).json({ message: 'Token inválido' });
      if (tipo && user.tipo !== tipo) return res.status(403).json({ message: 'Acesso negado' });
      req.user = user;
      next();
    });
  };
}

function login(tipo) {
  return (req, res) => {
    const { email } = req.body;
    let user;
    if (tipo === 'palestrante') {
      user = palestrantes.find(p => p.email === email);
    } else if (tipo === 'participante') {
      user = participantes.find(p => p.email === email);
    }
    if (!user) return res.status(401).json({ message: 'Usuário não encontrado' });
    const token = jwt.sign({ id: user.id, tipo }, SECRET, { expiresIn: '1h' });
    res.json({ token });
  };
}

module.exports = { authenticateUser, login, SECRET };