
const { palestrantes } = require('../model/db');
const { Palestrante } = require('../model/entities');

async function getUuid() {
  const { v4 } = await import('uuid');
  return v4;
}


async function registrarPalestrante({ nome, especialidade, email }) {
  if (palestrantes.find(p => p.email === email)) {
    throw new Error('Email já cadastrado');
  }
  const uuidv4 = await getUuid();
  const novo = new Palestrante(uuidv4(), nome, especialidade, email);
  palestrantes.push(novo);
  return novo;
}

module.exports = { registrarPalestrante };